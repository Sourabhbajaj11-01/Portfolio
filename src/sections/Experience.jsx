import { education, experience } from '../data/content.js';
import { Reveal, SectionHead } from '../components/ui.jsx';
import { LiveVisual, Metrics } from './Work.jsx';

export default function Experience() {
  return (
    <section className="section section--bordered" id="experience" aria-labelledby="exp-title">
      <div className="container">
        <SectionHead
          id="exp-title"
          eyebrow="Chapter 01 // Chronology"
          title="Education & Experience"
          aside="Computer science at NIT Patna, alongside freelance production work for real clients."
        />

        <div className="sub-head">
          <h3>Education</h3>
          <span className="label-caps">01 // Academic record</span>
        </div>
        <ol className="edu-list">
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} className="index-row" delay={i * 60}>
              <span className="label-caps">{String(i + 1).padStart(2, '0')}</span>
              <span className="index-row__title">{e.school}</span>
              <span className="index-row__sub">{e.detail}</span>
              <span className="index-row__end">
                <span className="label-code" style={{ color: 'var(--fg-highlight)' }}>{e.score}</span>
                <span className="label-caps">{e.period}</span>
              </span>
            </Reveal>
          ))}
        </ol>

        <div className="sub-head">
          <h3>Experience</h3>
          <span className="label-caps">02 // Professional work</span>
        </div>
        <div className="work-list">
          {experience.map((x) => (
            <Reveal as="article" key={x.role} className="card work-feature">
              <div className="work-feature__body">
                <div className="chip-row">
                  <span className="badge">{x.tag} // {x.period}</span>
                </div>
                <div>
                  <h3 className="headline-md">{x.role}</h3>
                  <p className="label-code muted" style={{ marginTop: 6 }}>
                    {x.org}
                  </p>
                </div>
                <p className="body-sm">{x.summary}</p>
                <ul className="work-bullets">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Metrics items={x.metrics} />
                <div className="chip-row">
                  {x.chips.map((c) => (
                    <span className="badge badge--plain" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="work-feature__visual">
                <LiveVisual kind={x.visual} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
