import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import InternshipCard from "../components/InternshipCard";
import ApplicationModal from "../components/ApplicationModal";
import { fetchInternships } from "../services/api";

const emptyFilters = { search: "", domain: "", mode: "", location: "" };

export default function HomePage() {
  const [filters, setFilters] = useState(emptyFilters);
  const [draftSearch, setDraftSearch] = useState("");
  const [internships, setInternships] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [status, setStatus] = useState("loading");
  const [selected, setSelected] = useState(null);

  const load = useCallback(async (activeFilters = filters, page = 1) => {
    setStatus("loading");
    try {
      const result = await fetchInternships({ ...activeFilters, page, limit: 10 });
      setInternships(result.data);
      setMeta(result.pagination);
      setStatus(result.data.length ? "ready" : "empty");
    } catch {
      setStatus("error");
    }
  }, [filters]);

  useEffect(() => { load(emptyFilters, 1); }, []);

  function updateFilter(event) {
    const next = { ...filters, [event.target.name]: event.target.value };
    setFilters(next);
    load(next, 1);
  }

  function search(event) {
    event.preventDefault();
    const next = { ...filters, search: draftSearch };
    setFilters(next);
    load(next, 1);
  }

  function clearFilters() {
    setFilters(emptyFilters);
    setDraftSearch("");
    load(emptyFilters, 1);
  }

  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Build your future</p>
            <h1>Find an internship that moves you forward.</h1>
            <p>Explore practical opportunities, develop new skills, and start building your career.</p>
            <form className="search-form" role="search" onSubmit={search}>
              <label className="sr-only" htmlFor="search">Search internships</label>
              <input id="search" value={draftSearch} onChange={(event) => setDraftSearch(event.target.value)} placeholder="Search title, skill, domain or location" />
              <button className="button primary" type="submit">Search</button>
            </form>
          </div>
        </section>

        <section className="internships-section" id="internships">
          <div className="section-heading">
            <div><p className="eyebrow">Opportunities</p><h2>Available internships</h2></div>
            <p>{meta.total} openings board</p>
          </div>
          <div className="filters" aria-label="Internship filters">
            <label>Domain
              <select name="domain" value={filters.domain} onChange={updateFilter}>
                <option value="">All domains</option>
                <option>Full Stack Development</option><option>UI/UX</option><option>Data Analytics</option><option>Cyber Security</option>
              </select>
            </label>
            <label>Work mode
              <select name="mode" value={filters.mode} onChange={updateFilter}>
                <option value="">All modes</option><option>Remote</option><option>Hybrid</option><option>On-site</option>
              </select>
            </label>
            <label>Location
              <select name="location" value={filters.location} onChange={updateFilter}>
                <option value="">All locations</option><option>India</option><option>Pune</option><option>Bengaluru</option>
              </select>
            </label>
            <button className="clear-button" type="button" onClick={clearFilters}>Clear Filters</button>
          </div>

          {status === "loading" && <div className="state" role="status"><span className="spinner" aria-hidden="true"></span>Loading internships...</div>}
          {status === "error" && <div className="state error-state" role="alert"><h3>Could not load internships</h3><p>The backend may be unavailable.</p><button className="button primary" type="button" onClick={() => load(filters, meta.page)}>Retry</button></div>}
          {status === "empty" && <div className="state"><h3>No internships found</h3><p>Try changing or clearing your filters.</p><button className="button secondary" type="button" onClick={clearFilters}>Clear Filters</button></div>}
          {status === "ready" && (
            <>
              <div className="internship-grid">
                {internships.map((internship) => <InternshipCard key={internship.id} internship={internship} onApply={setSelected} />)}
              </div>
              {meta.totalPages > 1 && (
                <nav className="pagination" aria-label="Pagination">
                  <button type="button" disabled={meta.page <= 1} onClick={() => load(filters, meta.page - 1)}>Previous</button>
                  <span>Page {meta.page} of {meta.totalPages}</span>
                  <button type="button" disabled={meta.page >= meta.totalPages} onClick={() => load(filters, meta.page + 1)}>Next</button>
                </nav>
              )}
            </>
          )}
        </section>

        <section className="domain-section" aria-labelledby="domains-title">
          <p className="eyebrow">Explore by domain</p><h2 id="domains-title">Discover your direction</h2>
          <div className="domain-grid">
            {["Full Stack Development","UI/UX","Data Analytics","Cyber Security"].map((domain, index) => (
              <button type="button" key={domain} onClick={() => { const next = { ...filters, domain }; setFilters(next); load(next, 1); }}>
                <span>{["</>","✦","▥","⬡"][index]}</span><strong>{domain}</strong>
              </button>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div><p className="eyebrow">About EdVyro</p><h2>Experience that prepares you for tomorrow.</h2></div>
          <p>EdVyro connects emerging talent with practical internship experiences across technology, design, data, and security.</p>
        </section>
      </main>
      <footer><Link className="brand footer-brand" to="/">EdVyro <small>Internships</small></Link><p>© {new Date().getFullYear()} EdVyro. Student opportunity board.</p></footer>
      {selected && <ApplicationModal internship={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
