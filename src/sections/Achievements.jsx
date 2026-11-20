import { achievements } from '../data/content.js';
import { ArrowUpRight, Counter, Reveal, SectionHead } from '../components/ui.jsx';

export default function Achievements() {
  return (
    <section className="section section--bordered" id="achievements" aria-labelledby="ach-title">
      <div className="container">
        <SectionHead
          id="ach-title"
          eyebrow="Chapter 03 // Recognition"
          title="Achievements"
          aside="Competitive programming and problem solving."
        />
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <Reveal key={a.label} className="card ach" delay={i * 90}>
              <div className="stat__value">
                <Counter value={a.value} suffix={a.suffix} />
              </div>
              <div className="stat__rule" />
              <span className="label-caps">{a.label}</span>
              <span className="ach__title">{a.title}</span>
              <p className="body-sm">{a.text}</p>
              {a.link ? (
                <a className="btn btn--ghost ach__link" href={a.link} target="_blank" rel="noreferrer">
                  {a.linkLabel} <ArrowUpRight />
                </a>
              ) : (
                a.linkLabel && <span className="label-caps ach__pending">Profile link coming soon</span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
