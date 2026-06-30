import { stats } from "../data/content";

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="eyebrow">Auckland, NZ · Open to roles</div>
        <div className="hero-row">
          <div>
            <h1>
              Ten years inside the ledger.
              <br />
              Now building <em>the model.</em>
            </h1>
            <p className="lede">
              I'm Tharaneetharan Thavarasan — an ERP consultant who spent a decade
              making SAP and Dynamics 365 systems tell the truth about a business,
              now training that same instinct on data science and machine learning.
            </p>
            <div className="ctas">
              <a href="#projects" className="btn btn-primary">
                See the work
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in touch
              </a>
            </div>
          </div>
        </div>

        <div className="ledger-strip">
          {stats.map((s) => (
            <div className="ledger-cell" key={s.label}>
              <div className="num">{s.value}</div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
