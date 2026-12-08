import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import skills from "../data/skills";

const Skills = () => (
    <section id="skills" className="section flow-large" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="heading-2">
            Skills
        </h2>
        <div className="skills-grid">
            {skills.map((group) => (
                <article key={group.title} className="card flow">
                    <FontAwesomeIcon icon={group.icon} className="card__icon" />
                    <h3 className="heading-4">{group.title}</h3>
                    <ul className="chip-list" aria-label={`${group.title} skills`}>
                        {group.items.map((item) => (
                            <li key={item} className="chip">
                                {item}
                            </li>
                        ))}
                    </ul>
                </article>
            ))}
        </div>
    </section>
);

export default Skills;
