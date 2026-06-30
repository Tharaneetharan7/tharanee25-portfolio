import { timeline } from "../data/content";

export default function Timeline() {
  return (
    <section id="path">
      <div className="wrap">
        <div className="section-head">
          <span className="tag">01</span>
          <h2>The path so far</h2>
        </div>
        <div className="spine">
          {timeline.map((item) => (
            <div className={`spine-item ${item.variant}`} key={item.title}>
              <div className="period">{item.period}</div>
              <h3>{item.title}</h3>
              <div className="org">{item.org}</div>
              <p>{item.description}</p>
              <div className="tags">
                {item.tags.map((t) => (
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
