import { useId } from "react";
import type { ArchNode, Architecture, NodeKind } from "../types";

// Renders a layered architecture diagram from data (see Architecture in
// src/types.ts). Layers run left → right on desktop and top → bottom on mobile;
// CSS shows the orientation that fits.

type Orientation = "horizontal" | "vertical";

interface Spacing {
    nodeW: number;
    nodeH: number;
    mainGap: number;
    crossGap: number;
}

interface Placed {
    node: ArchNode;
    layer: number;
    x: number;
    y: number;
}

interface Geometry {
    positions: Record<string, Placed>;
    nodeW: number;
    nodeH: number;
    width: number;
    height: number;
}

const KIND_LABELS: Record<NodeKind, string> = {
    client: "Client",
    service: "Service",
    data: "Data / queue",
    ai: "AI",
    external: "External",
};

const LAYOUTS: Record<Orientation, Spacing> = {
    horizontal: { nodeW: 196, nodeH: 58, mainGap: 84, crossGap: 22 },
    vertical: { nodeW: 176, nodeH: 58, mainGap: 58, crossGap: 14 },
};
const PAD = 14;

const layout = (architecture: Architecture, orientation: Orientation): Geometry => {
    const { nodeW, nodeH, mainGap, crossGap } = LAYOUTS[orientation];
    const horizontal = orientation === "horizontal";
    const crossSize = horizontal ? nodeH : nodeW;
    const mainSize = horizontal ? nodeW : nodeH;

    const spans = architecture.layers.map(
        (layer) => layer.length * crossSize + (layer.length - 1) * crossGap
    );
    const maxSpan = Math.max(...spans);
    const positions: Record<string, Placed> = {};

    architecture.layers.forEach((layer, layerIndex) => {
        const main = PAD + layerIndex * (mainSize + mainGap);
        const start = PAD + (maxSpan - spans[layerIndex]) / 2;
        layer.forEach((node, i) => {
            const cross = start + i * (crossSize + crossGap);
            positions[node.id] = {
                node,
                layer: layerIndex,
                x: horizontal ? main : cross,
                y: horizontal ? cross : main,
            };
        });
    });

    const layerCount = architecture.layers.length;
    const mainTotal = 2 * PAD + layerCount * mainSize + (layerCount - 1) * mainGap;
    const crossTotal = 2 * PAD + maxSpan;

    return {
        positions,
        nodeW,
        nodeH,
        width: horizontal ? mainTotal : crossTotal,
        height: horizontal ? crossTotal : mainTotal,
    };
};

// Curved connector between two nodes, plus its midpoint for the label.
const edgePath = (
    from: Placed,
    to: Placed,
    { nodeW, nodeH }: Pick<Geometry, "nodeW" | "nodeH">,
    horizontal: boolean
) => {
    const forward = to.layer >= from.layer;
    if (horizontal) {
        const x1 = forward ? from.x + nodeW : from.x;
        const x2 = forward ? to.x : to.x + nodeW;
        const y1 = from.y + nodeH / 2;
        const y2 = to.y + nodeH / 2;
        const mx = (x1 + x2) / 2;
        return {
            d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`,
            mid: { x: mx, y: (y1 + y2) / 2 },
        };
    }
    const x1 = from.x + nodeW / 2;
    const x2 = to.x + nodeW / 2;
    const y1 = forward ? from.y + nodeH : from.y;
    const y2 = forward ? to.y : to.y + nodeH;
    const my = (y1 + y2) / 2;
    return {
        d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`,
        mid: { x: (x1 + x2) / 2, y: my },
    };
};

interface DiagramSvgProps {
    architecture: Architecture;
    orientation: Orientation;
    markerId: string;
}

const DiagramSvg = ({ architecture, orientation, markerId }: DiagramSvgProps) => {
    const horizontal = orientation === "horizontal";
    const geometry = layout(architecture, orientation);
    const { positions, nodeW, nodeH, width, height } = geometry;

    return (
        <svg
            className={`arch__svg arch__svg--${orientation}`}
            viewBox={`0 0 ${width} ${height}`}
            width={width}
            height={height}
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <marker
                    id={markerId}
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                >
                    <path d="M0,0 L10,5 L0,10 z" className="arch__arrow" />
                </marker>
            </defs>

            {architecture.edges.map((edge) => {
                const { d } = edgePath(
                    positions[edge.from],
                    positions[edge.to],
                    geometry,
                    horizontal
                );
                return (
                    <path
                        key={`${edge.from}-${edge.to}`}
                        d={d}
                        className="arch__edge"
                        markerEnd={`url(#${markerId})`}
                    />
                );
            })}

            {Object.values(positions).map(({ node, x, y }) => (
                <g key={node.id} className={`arch__node arch__node--${node.kind}`}>
                    <rect x={x} y={y} width={nodeW} height={nodeH} rx="8" />
                    <rect
                        x={x}
                        y={y + 10}
                        width="4"
                        height={nodeH - 20}
                        rx="2"
                        className="arch__bar"
                    />
                    <text x={x + nodeW / 2} y={y + (node.sub ? 24 : 33)} className="arch__label">
                        {node.label}
                    </text>
                    {node.sub && (
                        <text x={x + nodeW / 2} y={y + 42} className="arch__sub">
                            {node.sub}
                        </text>
                    )}
                </g>
            ))}

            {/* Labels last so they sit above the lines. */}
            {architecture.edges
                .filter((edge) => edge.label)
                .map((edge) => {
                    const { mid } = edgePath(
                        positions[edge.from],
                        positions[edge.to],
                        geometry,
                        horizontal
                    );
                    return (
                        <text
                            key={`${edge.from}-${edge.to}-label`}
                            x={mid.x}
                            y={mid.y - 6}
                            className="arch__edge-label"
                        >
                            {edge.label}
                        </text>
                    );
                })}
        </svg>
    );
};

interface ArchitectureDiagramProps {
    architecture: Architecture;
    /** Project title, used to name the screen-reader description. */
    title: string;
}

const ArchitectureDiagram = ({ architecture, title }: ArchitectureDiagramProps) => {
    const baseId = useId().replace(/:/g, "");
    const allNodes = architecture.layers.flat();
    const nodes = Object.fromEntries(allNodes.map((node) => [node.id, node]));
    const kinds = [...new Set(allNodes.map((node) => node.kind))];

    return (
        <figure className="arch">
            <div className="arch__canvas">
                <DiagramSvg
                    architecture={architecture}
                    orientation="horizontal"
                    markerId={`${baseId}-h`}
                />
                <DiagramSvg
                    architecture={architecture}
                    orientation="vertical"
                    markerId={`${baseId}-v`}
                />
            </div>

            {/* Text version of the diagram for screen readers. */}
            <ul className="sr-only" aria-label={`${title} architecture connections`}>
                {architecture.edges.map((edge) => (
                    <li key={`${edge.from}-${edge.to}`}>
                        {nodes[edge.from].label} → {nodes[edge.to].label}
                        {edge.label && ` (${edge.label})`}
                    </li>
                ))}
            </ul>

            <figcaption className="arch__caption">
                <ul className="arch__legend" aria-hidden="true">
                    {kinds.map((kind) => (
                        <li key={kind} className={`arch__legend-item arch__node--${kind}`}>
                            <span className="arch__swatch" />
                            {KIND_LABELS[kind]}
                        </li>
                    ))}
                </ul>
                <span className="muted small">
                    Simplified, high-level view. Internal details are omitted.
                </span>
            </figcaption>
        </figure>
    );
};

export default ArchitectureDiagram;
