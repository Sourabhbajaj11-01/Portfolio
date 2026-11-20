import { hero, profile } from '../data/content.js';
import { scrollToId } from '../hooks/smoothScroll.js';
import { ArrowRight, DownloadIcon, Reveal } from '../components/ui.jsx';

function Portrait() {
  return (
    <figure className="hero__visual card">
      <div className="portrait">
        <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="720" height="987" fetchPriority="high" />
      </div>
      <figcaption className="portrait__caption">
        <span className="label-caps">FIG. 01 — {profile.name}</span>
        <span className="label-caps">NIT Patna // CSE ’27</span>
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const words = hero.headline.split(' ');

  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <div className="container">
        <div className="meta-strip label-caps">
          <span className="meta-strip__item">Role: <b>{profile.role}</b></span>
          <span className="meta-strip__item">Base: <b>{profile.base}</b></span>
          <span className="meta-strip__item">Domains: <b>{profile.domains}</b></span>
        </div>

        <div className="hero__grid">
          <div>
            <div className="label-caps">{hero.eyebrow}</div>
            <p className="hero__greeting">{hero.greeting}</p>
            <h1 className="display-hero hero__headline" id="hero-title" aria-label={hero.headline}>
              {words.map((w, i) => {
                const start = words.slice(0, i).join('').length + i;
                return (
                  <span className="word" key={i} aria-hidden="true">
                    {[...w].map((ch, j) => (
                      <span className="ch" key={j} style={{ animationDelay: `${300 + (start + j) * 24}ms` }}>
                        {ch}
                      </span>
                    ))}
                    {i < words.length - 1 ? '\u00A0' : ''}
                  </span>
                );
              })}
            </h1>
            <div className="hero__actions">
              <a
                href="#work"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('work');
                }}
              >
                Inspect Work <ArrowRight />
              </a>
              <a href={profile.resumeUrl} className="btn btn--ghost" target="_blank" rel="noreferrer">
                Resume <DownloadIcon />
              </a>
            </div>
          </div>

          <Portrait />
        </div>

        <div className="hero__boxes">
          <Reveal className="card info-box">
            <div className="label-caps">About // Brief</div>
            <p>{hero.about}</p>
            <div className="philosophy__stack">
              <span className="label-caps">Base:</span>
              <span className="label-code" style={{ color: 'var(--fg-highlight)' }}>{profile.base}</span>
              <span className="label-caps">Status:</span>
              <span className="label-code" style={{ color: 'var(--fg-highlight)' }}>{profile.status}</span>
            </div>
          </Reveal>
          <Reveal className="card info-box" delay={90}>
            <div className="label-caps">Practice Philosophy</div>
            <p>{hero.philosophy}</p>
            <div className="philosophy__stack">
              <span className="label-caps">Core stack:</span>
              {hero.stack.map((s) => (
                <span key={s} className="label-code" style={{ color: 'var(--fg-highlight)' }}>
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <span className="edition-rail label-caps">Edition 2026 // V2.0</span>
    </section>
  );
}
