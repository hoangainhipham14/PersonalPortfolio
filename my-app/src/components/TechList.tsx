interface TechListProps {
    tech: string[];
    /** Accessible name for the list. */
    label: string;
}

const TechList = ({ tech, label }: TechListProps) => (
    <ul className="chip-list" aria-label={label}>
        {tech.map((item) => (
            <li key={item} className="chip">
                {item}
            </li>
        ))}
    </ul>
);

export default TechList;
