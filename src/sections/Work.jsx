import { projects } from '../data/content.js';
import CanvasStage from '../components/CanvasStage.jsx';
import { apiScene, networkScene } from '../components/scenes.js';
import { ArrowUpRight, Reveal, SectionHead } from '../components/ui.jsx';

const VISUALS = {
  network: { scene: networkScene, label: 'Live // packet classification', aria: 'Animated neural network classifying network packets' },
  api: { scene: apiScene, label: 'Live // request cycle', aria: 'Animated diagram of requests flowing from client to API to database' },
};

export function LiveVisual({ kind }) {
  const v = VISUALS[kind];
  if (!v) return null;
  return (
    <>
      <CanvasStage scene={v.scene} ariaLabel={v.aria} />
      <span className="viz-label label-caps">
        <span className="status-dot" /> {v.label}
      </span>
    </>
  );
}

export function Metrics({ items }) {
  if (!items?.length) return null;
  return (
    <div className={`metrics ${items.length >= 4 ? 'metrics--4' : ''}`}>
      {items.map((m) => (
        <div className="metric" key={m.label}>
          <div className="label-caps">{m.label}</div>
          <div className="metric__value">{m.value}</div>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ p, reverse }) {
  return (
    <Reveal as="article" className={`card work-feature ${reverse ? 'work-feature--reverse' : ''}`}>
      <div className="work-feature__body">
        <div className="chip-row">
          <span className="badge">{p.tag}</span>
          {p.badge && <span className="badge">{p.badge}</span>}
        </div>
        <div>
          <h3 className="headline-md">{p.title}</h3>
          <p className="label-code muted" style={{ marginTop: 6 }}>
            {p.subtitle}
          </p>
        </div>
        <p className="body-sm">{p.description}</p>
        {p.bullets?.length > 0 && (
          <ul className="work-bullets">
            {p.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        <Metrics items={p.metrics} />
        <div className="chip-row">
          {p.stack.map((s) => (
            <span className="badge badge--plain" key={s}>
              {s}
            </span>
          ))}
        </div>
        {p.link && (
          <a className="btn btn--text" href={p.link} target="_blank" rel="noreferrer">
            View source <ArrowUpRight />
          </a>
        )}
      </div>
      <div className="work-feature__visual">
        {p.image ? (
          <div className="shot">
            <img src={p.image} alt={p.imageAlt || p.title} loading="lazy" width="1862" height="976" />
            <span className="viz-label label-caps">Product UI // Live build</span>
          </div>
        ) : (
          <LiveVisual kind={p.visual} />
        )}
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          eyebrow="Index // Selected Work"
          title="Featured Artifacts"
          aside="Research-grade machine learning and production systems, each with its architecture, results and stack in one place."
        />
        <div className="work-list">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
