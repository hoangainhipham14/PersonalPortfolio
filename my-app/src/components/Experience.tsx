import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faLanguage } from "@fortawesome/free-solid-svg-icons";
import experience, { education, languages } from "../data/experience";

const Experience = () => (
    <section id="experience" className="section flow-large" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="heading-2">
            Experience
        </h2>
        <ol className="timeline">
            {experience.map((job) => (
                <li key={`${job.company}-${job.start}`} className="timeline__item flow">
                    <div className="timeline__header">
                        <h3 className="heading-4">
                            {job.role} <span className="accent">· {job.company}</span>
                        </h3>
                        <p className="muted small">
                            {job.start} – {job.end}
                            {job.location && ` · ${job.location}`}
                        </p>
                    </div>
                    <ul className="bullet-list">
                        {job.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                </li>
            ))}
        </ol>
        <div className="info-grid">
            <article className="card flow">
                <h3 className="heading-4 icon-heading">
                    <FontAwesomeIcon icon={faGraduationCap} className="accent" />
                    Education
                </h3>
                {education.map((item) => (
                    <div key={item.school}>
                        <p>
                            <strong>{item.school}</strong>
                        </p>
                        <p>{item.degree}</p>
                        <p className="muted small">Graduated {item.end}</p>
                    </div>
                ))}
            </article>
            <article className="card flow">
                <h3 className="heading-4 icon-heading">
                    <FontAwesomeIcon icon={faLanguage} className="accent" />
                    Languages
                </h3>
                <ul className="flow">
                    {languages.map((language) => (
                        <li key={language.name}>
                            <strong>{language.name}</strong>
                            <span className="muted"> · {language.detail}</span>
                        </li>
                    ))}
                </ul>
            </article>
        </div>
    </section>
);

export default Experience;
