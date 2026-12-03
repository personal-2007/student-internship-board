import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ApplicationModal from "../components/ApplicationModal";
import { fetchInternship } from "../services/api";

export default function InternshipDetailsPage() {
  const { id } = useParams();
  const [internship, setInternship] = useState(null);
  const [status, setStatus] = useState("loading");
  const [selected, setSelected] = useState(false);

  async function load() {
    setStatus("loading");
    try {
      const result = await fetchInternship(id);
      setInternship(result.data[0]);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => { load(); }, [id]);

  if (status === "loading") return <main className="detail-page"><div className="state" role="status">Loading internship details...</div></main>;
  if (status === "error") return <main className="detail-page"><div className="state error-state" role="alert"><h1>Internship unavailable</h1><button className="button primary" type="button" onClick={load}>Retry</button><Link className="button secondary" to="/">Back to internships</Link></div></main>;

  return (
    <main className="detail-page">
      <Link className="back-link" to="/">← Back to internships</Link>
      <article className="detail-layout">
        <div className="detail-main">
          <p className="eyebrow">{internship.domain}</p>
          <h1>{internship.title}</h1>
          <p className="internship-id">ID: {internship.id}</p>
          <section><h2>About the internship</h2><p>{internship.description}</p></section>
          <section><h2>Responsibilities</h2><ul>{internship.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>Application information</h2><p>{internship.applicationInfo}</p></section>
        </div>
        <aside className="detail-summary">
          <h2>Internship summary</h2>
          <dl>
            <div><dt>Domain</dt><dd>{internship.domain}</dd></div>
            <div><dt>Work mode</dt><dd>{internship.mode}</dd></div>
            <div><dt>Location</dt><dd>{internship.location}</dd></div>
            <div><dt>Openings</dt><dd>{internship.openings}</dd></div>
          </dl>
          <h3>Required skills</h3>
          <div className="skill-list">{internship.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          <button className="button primary submit-button" type="button" onClick={() => setSelected(true)}>Apply Now</button>
        </aside>
      </article>
      {selected && <ApplicationModal internship={internship} onClose={() => setSelected(false)} />}
    </main>
  );
}
