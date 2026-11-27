import { useEffect, useState } from 'react';

type Props = {
  services?: string[];
  images?: Record<string, string>;
  autoplay?: boolean;
  intervalMs?: number;
};
const EMPTY: string[] = [];
const PHOTOS: Record<string, string> = {};
const CSS = `
.public-showcase, .public-showcase * { box-sizing: border-box; }
.public-showcase { background:#f7f8f3; color:#153c30; padding:clamp(48px,7vw,100px) 0; font-family:inherit; }
.ps-shell { width:min(1200px,92%); margin:auto; }
.ps-kicker { color:#806032; font-size:12px; font-weight:700; letter-spacing:2px; text-transform:uppercase; margin:0 0 14px; }
.ps-heading { font-size:clamp(30px,4vw,52px); line-height:1.12; letter-spacing:-.035em; margin:0; color:#153c30; max-width:850px; }
.ps-intro { color:#586a61; line-height:1.7; max-width:720px; margin:16px 0 34px; }
.ps-grid { display:grid; grid-template-columns:minmax(0, .85fr) minmax(0,1.15fr); gap:28px; align-items:start; }
.ps-list { display:grid; gap:9px; }
.ps-item { display:flex; align-items:center; gap:14px; width:100%; text-align:left; padding:17px 18px; border:1px solid #dce4db; border-radius:9px; background:white; color:#153c30; cursor:pointer; font:inherit; font-weight:600; transition:background .2s,color .2s; }
.ps-item:hover { border-color:#153c30; }
.ps-item[aria-pressed=true] { background:#153c30; color:white; border-color:#153c30; }
.ps-number { color:#806032; font-size:12px; flex-shrink:0; }
.ps-item[aria-pressed=true] .ps-number { color:#e8c58c; }
.ps-label { flex:1; overflow-wrap:anywhere; }
.ps-arrow { font-size:20px; }
.ps-card { background:white; border:1px solid #dce4db; border-radius:14px; overflow:hidden; box-shadow:0 16px 42px #153c3010; }
.ps-photo { aspect-ratio:16/10; background:#e2ebe2; display:grid; place-items:center; overflow:hidden; }
.ps-photo img { width:100%; height:100%; object-fit:cover; display:block; }
.ps-placeholder { text-align:center; padding:24px; color:#52695c; }
.ps-placeholder svg { width:64px; height:64px; display:block; margin:0 auto 12px; }
.ps-body { padding:clamp(20px,3vw,34px); animation:ps-enter .35s ease; }
.ps-body h3 { margin:0; font-size:clamp(24px,3vw,34px); color:#153c30; line-height:1.2; }
.ps-body p:not(.ps-kicker) { color:#586a61; line-height:1.7; margin:14px 0; }
.ps-controls { display:flex; align-items:center; gap:8px; border-top:1px solid #e3e9e0; padding-top:18px; margin-top:22px; flex-wrap:wrap; }
.ps-count { margin-right:auto; font-size:13px; color:#586a61; }
.ps-controls button { border:1px solid #dce4db; background:white; color:#153c30; border-radius:50%; width:42px; height:42px; cursor:pointer; font:inherit; }
.ps-controls button:hover { background:#153c30; color:white; }
.ps-controls button:disabled { opacity:.4; cursor:default; }
.public-showcase button:focus-visible { outline:3px solid #b88a49; outline-offset:3px; }
@keyframes ps-enter { from { opacity:.4; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
@media(max-width:760px) { .ps-grid { grid-template-columns:1fr; gap:18px; } .ps-list { max-height:270px; overflow-y:auto; padding:3px; } .ps-item { padding:14px; } }
@media(prefers-reduced-motion:reduce) { .public-showcase * { animation:none!important; transition:none!important; } }
`;
function describe(name: string) {
  if (/grievance/i.test(name)) return 'Citizen engagement and public grievance assistance.';
  if (/education|student/i.test(name)) return 'Education, learning opportunities and student support.';
  if (/health|medical/i.test(name)) return 'Public healthcare and community medical support.';
  if (/women|youth/i.test(name)) return 'Women and youth empowerment, skills and opportunities.';
  if (/environment/i.test(name)) return 'Environmental awareness and sustainable development.';
  if (/infrastructure/i.test(name)) return 'Public infrastructure and local development.';
  if (/welfare/i.test(name)) return 'Social welfare and inclusive community development.';
  return 'Public service, governance and community development in Telangana.';
}
function InitiativePhoto({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="ps-photo">{src && !failed ? <img src={src} alt={name} onError={() => setFailed(true)} /> : <div className="ps-placeholder"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 24L32 10L56 24H8ZM12 52H52M8 56H56M16 28V48M27 28V48M37 28V48M48 28V48" /></svg>Initiative photograph</div>}</div>;
}
export default function HomeServicesStrip({ services = EMPTY, images = PHOTOS, autoplay = true, intervalMs = 6000 }: Props) {
  const names = (Array.isArray(services) ? services : []).filter((name): name is string => typeof name === 'string' && !!name.trim()).map(name => name.trim());
  const signature = JSON.stringify(names);
  const count = names.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => setActive(0), [signature]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!autoplay || paused || focused || hovered || reduced || count < 2) return;
    const timer = window.setInterval(() => { if (!document.hidden) setActive(i => (i + 1) % count); }, Math.max(4000, intervalMs));
    return () => window.clearInterval(timer);
  }, [autoplay, paused, focused, hovered, reduced, count, intervalMs, active]);
  if (!count) return null;
  const index = active % count;
  const name = names[index];
  const src = images?.[name];
  const move = (step: number) => { setPaused(true); setActive(i => (i + step + count) % count); };
  return (
    <section className="public-showcase" aria-label="Public services and development initiatives" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
      <style>{CSS}</style>
      <div className="ps-shell">
        <header><p className="ps-kicker">Public Service &amp; Governance</p><h2 className="ps-heading">Public Services &amp; Development Initiatives</h2><p className="ps-intro">Explore public welfare, community development and governance initiatives across Telangana.</p></header>
        <div className="ps-grid">
          <div className="ps-list" aria-label="Select initiative">
            {names.map((title, i) => <button key={title + i} type="button" className="ps-item" aria-pressed={i === index} onClick={() => { setActive(i); setPaused(true); }}><span className="ps-number">{String(i + 1).padStart(2, '0')}</span><span className="ps-label">{title}</span><span className="ps-arrow" aria-hidden="true">↗</span></button>)}
          </div>
          <article className="ps-card">
            <InitiativePhoto key={name + src} src={src} name={name} />
            <div className="ps-body" key={name}><p className="ps-kicker">Featured Initiative</p><h3>{name}</h3><p>{describe(name)}</p></div>
            <div className="ps-body" style={{paddingTop:0}}><div className="ps-controls"><span className="ps-count">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span><button type="button" aria-label="Previous initiative" disabled={count < 2} onClick={() => move(-1)}>←</button><button type="button" aria-label="Next initiative" disabled={count < 2} onClick={() => move(1)}>→</button>{autoplay && !reduced && count > 1 && <button type="button" aria-label={paused ? 'Play rotation' : 'Pause rotation'} onClick={() => setPaused(p => !p)}>{paused ? '▶' : 'Ⅱ'}</button>}</div></div>
          </article>
        </div>
      </div>
    </section>
  );
}
