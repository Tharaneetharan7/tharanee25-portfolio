import { skillColumns } from "../data/content";

function bar(level: number): string {
  const filled = "█".repeat(level);
  const empty = "░".repeat(10 - level);
  return filled + empty;
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <span className="tag">03</span>
          <h2>Where the two sides meet</h2>
        </div>
        <div className="skill-cols">
          {skillColumns.map((col) => (
            <div className={`skill-col ${col.variant}`} key={col.title}>
              <h3>{col.title}</h3>
              <ul className="skill-list">
                {col.skills.map((s) => (
                  <li key={s.name}>
                    {s.name} <span className="bar">{bar(s.level)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
