import { Link } from "react-router-dom";

export default function InternshipCard({ internship, onApply }) {
  return (
    <article className="internship-card" aria-labelledby={`title-${internship.id}`}>
      <div className="card-top">
        <span className="domain-badge">{internship.domain}</span>
        <span className="mode-badge">{internship.mode}</span>
      </div>
      <h3 id={`title-${internship.id}`}>{internship.title}</h3>
      <p className="internship-id">ID: {internship.id}</p>
      <dl className="card-meta">
        <div><dt>Location</dt><dd>{internship.location}</dd></div>
        <div><dt>Openings</dt><dd>{internship.openings}</dd></div>
      </dl>
      <div className="skill-list" aria-label="Required skills">
        {internship.skills.map((skill) => <span key={skill}>{skill}</span>)}
      </div>
      <div className="card-actions">
        <Link className="button secondary" to={`/internships/${internship.id}`}>View Details</Link>
        <button className="button primary" type="button" onClick={() => onApply(internship)}>Apply Now</button>
      </div>
    </article>
  );
}
