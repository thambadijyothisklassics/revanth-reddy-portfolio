import { useEffect, useState } from 'react';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Image as ImageIcon,
} from 'lucide-react';

type Props = {
  services?: string[];
  images?: Record<string, string>;
  autoplay?: boolean;
  intervalMs?: number;
};

const EMPTY: string[] = [];

const PHOTOS: Record<string, string> = {};

/* ==========================================
   PROFESSIONAL PUBLIC SERVICES STYLES
   Orange | White | Green
========================================== */

const CSS = `

.public-showcase,
.public-showcase * {
  box-sizing: border-box;
}

.public-showcase {
  --ps-orange: #ff9933;
  --ps-green: #138808;
  --ps-white: #ffffff;
  --ps-text: #333333;
  --ps-muted: #666666;

  width: 100%;
  max-width: 100%;
  overflow: hidden;

  padding: 65px 0;

  background: linear-gradient(
    120deg,
    #fff3e6,
    #ffffff,
    #eaf5e8
  );

  font-family: inherit;
}

/* MAIN CONTAINER */

.public-showcase .ps-shell {
  width: 100%;
  max-width: 1440px;

  margin: 0 auto;
  padding: 0 40px;
}

/* SECTION HEADER */

.public-showcase .ps-header {
  max-width: 950px;
  margin-bottom: 35px;
}

.public-showcase .ps-kicker {
  color: #a65300;

  font-size: 12px;
  font-weight: 750;
  letter-spacing: 2px;
  text-transform: uppercase;

  margin: 0 0 14px;
}

.public-showcase .ps-heading {
  color: #138808;

  font-size: clamp(30px, 3.2vw, 46px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.8px;

  margin: 0;
}

/* TRICOLOUR ACCENT */

.public-showcase .ps-accent {
  width: 90px;
  height: 4px;

  margin: 20px 0;

  border-radius: 5px;

  background: linear-gradient(
    to right,
    #ff9933 33.33%,
    #e5e5e5 33.33%,
    #e5e5e5 66.66%,
    #138808 66.66%
  );
}

.public-showcase .ps-intro {
  color: #555555;

  font-size: 16px;
  line-height: 1.8;

  max-width: 850px;
  margin: 0;
}

/* ==========================================
   TWO COLUMN LAYOUT
========================================== */

.public-showcase .ps-grid {
  display: grid;

  grid-template-columns:
    minmax(0, 0.85fr)
    minmax(0, 1.15fr);

  gap: 30px;
  align-items: start;

  width: 100%;
}

/* ==========================================
   LEFT SIDE SERVICES LIST
========================================== */

.public-showcase .ps-list {
  display: grid;
  gap: 12px;

  min-width: 0;
  width: 100%;
}

.public-showcase .ps-item {
  display: flex;
  align-items: center;
  gap: 15px;

  width: 100%;
  min-height: 62px;

  padding: 16px 20px;

  background: #ffffff;
  color: #333333;

  border: 1px solid #dce8d8;
  border-left: 3px solid #ff9933;
  border-radius: 12px;

  text-align: left;
  font: inherit;
  font-size: 15px;
  font-weight: 650;

  cursor: pointer;

  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.public-showcase .ps-item:hover {
  background: #f0f8ed;
  border-color: #138808;

  transform: translateX(3px);
}

/* ACTIVE SERVICE */

.public-showcase .ps-item[aria-pressed="true"] {
  background: #138808;
  color: #ffffff;

  border-color: #138808;
  border-left-color: #ff9933;

  box-shadow:
    0 6px 18px rgba(19, 136, 8, 0.12);
}

/* SERVICE NUMBER */

.public-showcase .ps-number {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 34px;
  height: 34px;

  flex-shrink: 0;

  background: #fff3e6;
  color: #a65300;

  border-radius: 8px;

  font-size: 12px;
  font-weight: 750;
}

.public-showcase
.ps-item[aria-pressed="true"] .ps-number {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.public-showcase .ps-label {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.public-showcase .ps-arrow {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  color: #138808;
}

.public-showcase
.ps-item[aria-pressed="true"] .ps-arrow {
  color: #ffffff;
}

/* ==========================================
   FEATURED INITIATIVE CARD
========================================== */

.public-showcase .ps-card {
  display: flex;
  flex-direction: column;

  width: 100%;
  min-width: 0;

  background: #ffffff;

  border: 1px solid #ff9933;
  border-bottom: 3px solid #138808;
  border-radius: 22px;

  overflow: hidden;

  box-shadow:
    0 12px 35px rgba(19, 136, 8, 0.07);
}

/* IMAGE CONTAINER */

.public-showcase .ps-photo {
  position: relative;

  display: grid;
  place-items: center;

  width: 100%;
  height: 380px;

  background: #edf5ea;

  overflow: hidden;
}

.public-showcase .ps-photo img {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center;

  border: none;
  border-radius: 0;

  transition: transform 0.5s ease;
}

.public-showcase .ps-photo:hover img {
  transform: scale(1.035);
}

/* IMAGE BADGE */

.public-showcase .ps-image-badge {
  position: absolute;
  top: 18px;
  left: 18px;
  z-index: 2;

  padding: 9px 14px;

  background: #138808;
  color: #ffffff;

  border-radius: 7px;

  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;

  text-transform: uppercase;
}

/* IMAGE FALLBACK */

.public-showcase .ps-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;

  padding: 25px;

  color: #138808;
  text-align: center;
}

.public-showcase .ps-placeholder svg {
  margin-bottom: 15px;
}

/* ==========================================
   CARD CONTENT
========================================== */

.public-showcase .ps-body {
  padding: 28px 30px 20px;

  min-width: 0;

  animation: ps-showcase-enter 0.35s ease;
}

.public-showcase .ps-body .ps-kicker {
  color: #a65300;

  font-size: 11px;
  font-weight: 750;
  letter-spacing: 1.8px;

  margin: 0 0 12px;
}

.public-showcase .ps-body h3 {
  color: #138808;

  font-size: clamp(23px, 2.5vw, 32px);
  font-weight: 750;
  line-height: 1.3;

  margin: 0;

  overflow-wrap: anywhere;
}

.public-showcase .ps-card-accent {
  width: 70px;
  height: 3px;

  margin: 16px 0;

  border-radius: 5px;

  background: linear-gradient(
    to right,
    #ff9933 33.33%,
    #e5e5e5 33.33%,
    #e5e5e5 66.66%,
    #138808 66.66%
  );
}

.public-showcase .ps-description {
  color: #555555;

  font-size: 15px;
  line-height: 1.8;

  margin: 0;
}

/* ==========================================
   SLIDER CONTROLS
========================================== */

.public-showcase .ps-footer {
  padding: 0 30px 25px;
}

.public-showcase .ps-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  gap: 10px;

  padding-top: 18px;

  border-top: 1px solid #dce8d8;
}

.public-showcase .ps-count {
  margin-right: auto;

  color: #138808;

  font-size: 14px;
  font-weight: 700;

  font-variant-numeric: tabular-nums;
}

.public-showcase .ps-controls button {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  padding: 0;

  background: #138808;
  color: #ffffff;

  border: 1px solid #138808;
  border-radius: 50%;

  cursor: pointer;

  transition:
    background 0.25s ease,
    transform 0.25s ease;
}

.public-showcase .ps-controls button:hover {
  background: #ff9933;
  border-color: #ff9933;
  color: #222222;

  transform: translateY(-2px);
}

.public-showcase .ps-controls button:disabled {
  opacity: 0.4;
  cursor: default;
  transform: none;
}

.public-showcase button:focus-visible {
  outline: 3px solid #ff9933;
  outline-offset: 3px;
}

/* SLIDE ANIMATION */

@keyframes ps-showcase-enter {

  from {
    opacity: 0.4;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ==========================================
   TABLET RESPONSIVE
========================================== */

@media (max-width: 1100px) {

  .public-showcase {
    padding: 50px 0;
  }

  .public-showcase .ps-shell {
    padding: 0 30px;
  }

  .public-showcase .ps-grid {
    gap: 22px;
  }

  .public-showcase .ps-photo {
    height: 330px;
  }

  .public-showcase .ps-item {
    padding: 14px;
    gap: 10px;
    font-size: 14px;
  }

  .public-showcase .ps-body {
    padding: 24px 24px 20px;
  }

  .public-showcase .ps-footer {
    padding: 0 24px 22px;
  }
}

/* ==========================================
   MOBILE RESPONSIVE
========================================== */

@media (max-width: 768px) {

  .public-showcase {
    padding: 40px 0;
  }

  .public-showcase .ps-shell {
    padding: 0 20px;
  }

  .public-showcase .ps-header {
    margin-bottom: 25px;
  }

  .public-showcase .ps-heading {
    font-size: 30px;
  }

  .public-showcase .ps-intro {
    font-size: 15px;
  }

  .public-showcase .ps-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 25px;
  }

  .public-showcase .ps-list {
    max-height: 300px;
    overflow-y: auto;
    padding: 3px;
  }

  .public-showcase .ps-item {
    min-height: 58px;
  }

  .public-showcase .ps-photo {
    height: 300px;
  }

  .public-showcase .ps-card {
    border-radius: 18px;
  }

  .public-showcase .ps-body {
    padding: 22px 20px 18px;
  }

  .public-showcase .ps-footer {
    padding: 0 20px 20px;
  }
}

@media (max-width: 480px) {

  .public-showcase .ps-shell {
    padding: 0 16px;
  }

  .public-showcase .ps-photo {
    height: 240px;
  }

  .public-showcase .ps-body h3 {
    font-size: 23px;
  }

  .public-showcase .ps-controls button {
    width: 38px;
    height: 38px;
  }

  .public-showcase .ps-image-badge {
    top: 12px;
    left: 12px;
    font-size: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .public-showcase * {
    animation: none !important;
    transition: none !important;
  }
}

`;

/* ==========================================
   INITIATIVE DESCRIPTIONS
========================================== */

function describe(name: string) {

  if (/grievance/i.test(name)) {
    return 'Citizen engagement and public grievance assistance.';
  }

  if (/education|student/i.test(name)) {
    return 'Education, learning opportunities and student support.';
  }

  if (/health|medical/i.test(name)) {
    return 'Public healthcare and community medical support.';
  }

  if (/women|youth/i.test(name)) {
    return 'Women and youth empowerment, skills and opportunities.';
  }

  if (/environment/i.test(name)) {
    return 'Environmental awareness and sustainable development.';
  }

  if (/infrastructure/i.test(name)) {
    return 'Public infrastructure and local development.';
  }

  if (/farmer|agriculture/i.test(name)) {
    return 'Agricultural development, farmer welfare and rural livelihoods.';
  }

  if (/welfare/i.test(name)) {
    return 'Social welfare and inclusive community development.';
  }

  return 'Public service, governance and community development in Telangana.';
}

/* ==========================================
   INITIATIVE IMAGE COMPONENT
========================================== */

function InitiativePhoto({
  src,
  name,
}: {
  src?: string;
  name: string;
}) {

  const [failed, setFailed] = useState(false);

  return (

    <div className="ps-photo">

      {src && !failed ? (

        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />

      ) : (

        <div className="ps-placeholder">

          <ImageIcon
            size={60}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span>Initiative photograph</span>

        </div>

      )}

      <span className="ps-image-badge">
        Public Initiative
      </span>

    </div>

  );
}

/* ==========================================
   MAIN HOME SERVICES COMPONENT
========================================== */

export default function HomeServicesStrip({

  services = EMPTY,
  images = PHOTOS,
  autoplay = true,
  intervalMs = 6000,

}: Props) {

  const names = (
    Array.isArray(services) ? services : []
  )
    .filter(
      (name): name is string =>
        typeof name === 'string' &&
        Boolean(name.trim())
    )
    .map(name => name.trim());

  const signature = JSON.stringify(names);

  const count = names.length;

  const [active, setActive] = useState(0);

  const [paused, setPaused] = useState(false);

  const [focused, setFocused] = useState(false);

  const [hovered, setHovered] = useState(false);

  const [reduced, setReduced] = useState(false);

  /* RESET WHEN ADMIN SERVICES CHANGE */

  useEffect(() => {

    setActive(0);

  }, [signature]);

  /* REDUCED MOTION SUPPORT */

  useEffect(() => {

    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const update = () => {

      setReduced(media.matches);

    };

    update();

    media.addEventListener('change', update);

    return () => {

      media.removeEventListener('change', update);

    };

  }, []);

  /* AUTOMATIC SLIDESHOW */

  useEffect(() => {

    if (
      !autoplay ||
      paused ||
      focused ||
      hovered ||
      reduced ||
      count < 2
    ) {
      return;
    }

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setActive(
          current => (current + 1) % count
        );

      }

    }, Math.max(4000, intervalMs));

    return () => {

      window.clearInterval(timer);

    };

  }, [
    autoplay,
    paused,
    focused,
    hovered,
    reduced,
    count,
    intervalMs,
    active,
  ]);

  if (!count) {
    return null;
  }

  const index = active % count;

  const name = names[index];

  const src = images?.[name];

  /* PREVIOUS AND NEXT SLIDE */

  const move = (step: number) => {

    setPaused(true);

    setActive(
      current =>
        (current + step + count) % count
    );

  };

  return (

    <section
      className="public-showcase"
      aria-label="Public services and development initiatives"

      onMouseEnter={() => setHovered(true)}

      onMouseLeave={() => setHovered(false)}

      onFocusCapture={() => setFocused(true)}

      onBlurCapture={event => {

        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {

          setFocused(false);

        }

      }}
    >

      <style>{CSS}</style>

      <div className="ps-shell">

        {/* SECTION HEADING */}

        <header className="ps-header">

          <p className="ps-kicker">
            Public Service &amp; Governance
          </p>

          <h2 className="ps-heading">
            Public Services &amp; Development Initiatives
          </h2>

          <div
            className="ps-accent"
            aria-hidden="true"
          />

          <p className="ps-intro">
            Explore public welfare, community
            development and governance initiatives
            across Telangana.
          </p>

        </header>

        {/* MAIN GRID */}

        <div className="ps-grid">

          {/* LEFT SIDE SERVICES */}

          <div
            className="ps-list"
            aria-label="Select initiative"
          >

            {names.map((title, i) => (

              <button

                key={title + i}

                type="button"

                className="ps-item"

                aria-pressed={i === index}

                onClick={() => {

                  setActive(i);

                  setPaused(true);

                }}
              >

                <span className="ps-number">

                  {String(i + 1).padStart(2, '0')}

                </span>

                <span className="ps-label">

                  {title}

                </span>

                <span
                  className="ps-arrow"
                  aria-hidden="true"
                >

                  <ArrowUpRight size={19} />

                </span>

              </button>

            ))}

          </div>

          {/* RIGHT SIDE FEATURED CARD */}

          <article className="ps-card">

            <InitiativePhoto

              key={name + src}

              src={src}

              name={name}

            />

            {/* CARD CONTENT */}

            <div
              className="ps-body"
              key={name}
            >

              <p className="ps-kicker">

                Featured Initiative

              </p>

              <h3>{name}</h3>

              <div
                className="ps-card-accent"
                aria-hidden="true"
              />

              <p className="ps-description">

                {describe(name)}

              </p>

            </div>

            {/* SLIDER NAVIGATION */}

            <div className="ps-footer">

              <div className="ps-controls">

                <span className="ps-count">

                  {String(index + 1).padStart(2, '0')}

                  {' / '}

                  {String(count).padStart(2, '0')}

                </span>

                {/* PREVIOUS BUTTON */}

                <button

                  type="button"

                  aria-label="Previous initiative"

                  disabled={count < 2}

                  onClick={() => move(-1)}

                >

                  <ArrowLeft size={18} />

                </button>

                {/* NEXT BUTTON */}

                <button

                  type="button"

                  aria-label="Next initiative"

                  disabled={count < 2}

                  onClick={() => move(1)}

                >

                  <ArrowRight size={18} />

                </button>

                {/* PLAY AND PAUSE BUTTON */}

                {autoplay &&
                  !reduced &&
                  count > 1 && (

                    <button

                      type="button"

                      aria-label={
                        paused
                          ? 'Play rotation'
                          : 'Pause rotation'
                      }

                      onClick={() =>
                        setPaused(current => !current)
                      }

                    >

                      {paused ? (

                        <Play size={17} />

                      ) : (

                        <Pause size={17} />

                      )}

                    </button>

                  )}

              </div>

            </div>

          </article>

        </div>

      </div>

    </section>

  );
}