import { skills } from '../data/content.js';
import { Reveal, SectionHead } from '../components/ui.jsx';

export default function Stack() {
  const total = skills.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="section section--bordered" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionHead
          id="stack-title"
          eyebrow="Chapter 02 // Capability Index"
          title="Technologies & Tools"
          aside={`${total} languages, frameworks and tools across ${skills.length} disciplines.`}
        />
        <div className="stack-grid">
          {skills.map((g, i) => (
            <Reveal key={g.group} className="card stack-block" delay={(i % 3) * 70}>
              <div className="stack-block__head">
                <span className="label-caps">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="stack-block__title">{g.group}</h3>
                <span className="label-caps">{String(g.items.length).padStart(2, '0')} items</span>
              </div>
              <ul className="stack-block__list">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
