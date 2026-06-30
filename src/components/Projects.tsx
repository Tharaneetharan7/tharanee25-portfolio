import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="alt-bg">
      <div className="wrap">
        <div className="section-head">
          <span className="tag">02</span>
          <h2>Data &amp; ML projects</h2>
        </div>
        <div className="grid">
          {projects.map((p) => (
            <div className="card" key={p.title}>
              <div className="idx">{p.index}</div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
