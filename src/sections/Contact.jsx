import { useEffect, useState } from 'react';
import { profile, socials } from '../data/content.js';
import { formatTime, useNow } from '../hooks/useNow.js';
import { ArrowRight, ArrowUpRight, CopyIcon, PhoneIcon, Reveal } from '../components/ui.jsx';

const ENGAGEMENTS = [
  { id: 'internship', title: 'Internship / Full-time', text: 'SDE, full stack or ML engineering roles' },
  { id: 'freelance', title: 'Freelance project', text: 'Web apps, REST APIs, MERN or FastAPI builds' },
  { id: 'research', title: 'Research / Collaboration', text: 'ML security, anomaly detection, LLM pipelines' },
  { id: 'hello', title: 'Just saying hi', text: 'Hackathons, competitive programming, ideas' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useToast() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => setMsg(''), 2400);
    return () => clearTimeout(id);
  }, [msg]);
  return [msg, setMsg];
}

function PulsePanel() {
  const now = useNow();
  return (
    <div className="card pulse-panel">
      <div className="chip-row" style={{ justifyContent: 'space-between' }}>
        <span className="label-caps">Synchronous Pulse</span>
        <span className="badge">IST · UTC+5:30</span>
      </div>
      <div className="clock-block">
        <div className="chip-row" style={{ justifyContent: 'space-between' }}>
          <span className="label-caps">Local // {profile.base}</span>
          <span className="label-caps" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
            <span className="status-dot" /> Online
          </span>
        </div>
        <div className="clock-block__time">{formatTime(now, profile.timezone)}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [toast, setToast] = useToast();
  const [type, setType] = useState('internship');
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' });
  const [errors, setErrors] = useState({});

  const copyText = async (text, done) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(done);
    } catch {
      setToast(text);
    }
  };
  const copyEmail = () => copyText(profile.email, 'Email copied to clipboard');

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please add a valid email.';
    if (form.message.trim().length < 10) next.message = 'A sentence or two helps (10+ characters).';
    setErrors(next);
    if (Object.keys(next).length) return;

    const engagement = ENGAGEMENTS.find((x) => x.id === type)?.title ?? '';
    const subject = `[Portfolio] ${engagement} — ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.org.trim() ? `Organisation / URL: ${form.org.trim()}` : null,
      `Engagement: ${engagement}`,
      '',
      form.message.trim(),
    ]
      .filter((l) => l !== null)
      .join('\n');

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setToast('Opening your email app…');
  };

  return (
    <section className="section section--bordered" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className="label-caps">
            <span className="status-dot" style={{ display: 'inline-block', marginRight: 8, verticalAlign: 'middle' }} />
            Protocol 04 // Collaboration
          </div>
          <h2 className="display-hero contact-hero" id="contact-title">
            Let’s build something remarkable.
          </h2>
          <p className="body-lg" style={{ maxWidth: '56ch' }}>
            Open to internships, freelance builds and research collaborations in full stack engineering and applied ML.
          </p>
        </Reveal>

        <div className="contact-layout">
          <Reveal as="form" className="card dossier" onSubmit={submit} noValidate>
            <div className="dossier__head">
              <div>
                <h3 className="headline-sm">Initiate Project Dossier</h3>
                <p className="body-sm">Opens your email app with everything pre-filled.</p>
              </div>
              <span className="badge">Step 01/01</span>
            </div>

            <div className="dossier__group">
              <span className="label-caps">01 // Engagement type</span>
              <div className="option-grid" role="group" aria-label="Engagement type">
                {ENGAGEMENTS.map((o) => (
                  <button type="button" key={o.id} className="option" aria-pressed={type === o.id} onClick={() => setType(o.id)}>
                    <b>{o.title}</b>
                    <span>{o.text}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="dossier__group">
              <span className="label-caps">02 // Details</span>
              <div className="field-grid">
                <label className="field">
                  <span className="label-caps">Full name</span>
                  <input className="input" value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <span className="field__error">{errors.name}</span>}
                </label>
                <label className="field">
                  <span className="label-caps">Contact email</span>
                  <input className="input" type="email" value={form.email} onChange={update('email')} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
                  {errors.email && <span className="field__error">{errors.email}</span>}
                </label>
                <label className="field field--full">
                  <span className="label-caps">Organisation / URL (optional)</span>
                  <input className="input" value={form.org} onChange={update('org')} placeholder="https://company.com" />
                </label>
                <label className="field field--full">
                  <span className="label-caps">Brief</span>
                  <textarea className="input" value={form.message} onChange={update('message')} placeholder="What are you building, and how can I help?" aria-invalid={!!errors.message} />
                  {errors.message && <span className="field__error">{errors.message}</span>}
                </label>
              </div>
            </div>

            <div className="dossier__foot">
              <span className="label-caps">Replies go straight to {profile.email}</span>
              <button type="submit" className="btn btn--primary">
                Send Inquiry <ArrowRight />
              </button>
            </div>
          </Reveal>

          <Reveal className="contact-side" delay={100}>
            <PulsePanel />
            <button type="button" className="card contact-card" onClick={copyEmail}>
              <span className="chip-row" style={{ justifyContent: 'space-between' }}>
                <span className="label-caps">Direct Inquiries</span>
                <CopyIcon />
              </span>
              <span className="contact-card__value">{profile.email}</span>
              <span className="label-caps">Click to copy</span>
            </button>
            <div className="card contact-card contact-card--split">
              <span className="chip-row" style={{ justifyContent: 'space-between' }}>
                <span className="label-caps">Mobile</span>
                <PhoneIcon />
              </span>
              <a className="contact-card__value" href={profile.phoneHref}>
                {profile.phone}
              </a>
              <span className="chip-row" style={{ gap: 14 }}>
                <a className="label-caps contact-card__action" href={profile.phoneHref}>
                  Call
                </a>
                <button type="button" className="label-caps contact-card__action" onClick={() => copyText(profile.phone, 'Number copied')}>
                  Copy
                </button>
              </span>
            </div>
            {socials.map((s) =>
              s.href ? (
                <a key={s.key} className="card contact-card" href={s.href} target="_blank" rel="noreferrer">
                  <span className="chip-row" style={{ justifyContent: 'space-between' }}>
                    <span className="label-caps">{s.label}</span>
                    <ArrowUpRight />
                  </span>
                  <span className="contact-card__value">{s.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                  <span className="label-caps">Open profile ↗</span>
                </a>
              ) : null
            )}
          </Reveal>
        </div>
      </div>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </section>
  );
}
