import { useEffect, useRef, useState } from 'react';

type Props = {
  services?: string[];
  images?: Record<string, string>;
  autoplay?: boolean;
  intervalMs?: number;
};

const EMPTY: string[] = [];
const PHOTOS: Record<string, string> = {};

const CSS = String.raw`

/* ==========================================
   PUBLIC SERVICES - DESKTOP DESIGN
========================================== */

.public-showcase,
.public-showcase * {
  box-sizing: border-box;
}

.public-showcase {
  background: linear-gradient(
    115deg,
    #fff3e6,
    #ffffff,
    #eaf5e8
  );
  color: #26332b;
  padding: clamp(48px, 6vw, 90px) 0;
  font-family: inherit;
}

.public-showcase .ps-shell {
  width: min(1200px, 92%);
  margin: 0 auto;
}

.public-showcase .ps-kicker {
  color: #a65d15;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  margin: 0 0 14px;
}

.public-showcase .ps-heading {
  font-size: clamp(30px, 3.5vw, 42px);
  line-height: 1.2;
  letter-spacing: -0.7px;
  margin: 0;
  color: #138808;
  font-weight: 800;
}

.public-showcase .ps-heading::after {
  content: "";
  display: block;
  width: 80px;
  height: 3px;
  margin-top: 20px;
  background: linear-gradient(
    to right,
    #ff9933 33.33%,
    #dddddd 33.33%,
    #dddddd 66.66%,
    #138808 66.66%
  );
}

.public-showcase .ps-intro {
  color: #58685e;
  font-size: 14px;
  line-height: 1.7;
  margin: 18px 0 32px;
}

.public-showcase .ps-grid {
  display: grid;
  grid-template-columns:
    minmax(0, .85fr)
    minmax(0, 1.15fr);
  gap: 26px;
  align-items: start;
}

.public-showcase .ps-list {
  display: grid;
  gap: 10px;
}

.public-showcase .ps-item {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 60px;
  text-align: left;
  padding: 14px 18px;
  border: 1px solid #d5e3d1;
  border-left: 2px solid #ff9933;
  border-radius: 10px;
  background: #ffffff;
  color: #26332b;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  transition: all .25s ease;
}

.public-showcase .ps-item:hover {
  border-color: #138808;
  background: #eaf5e8;
}

.public-showcase .ps-item[aria-pressed="true"] {
  background: #138808;
  color: #ffffff;
  border-color: #138808;
  border-left-color: #ff9933;
  box-shadow: 0 5px 15px rgba(19,136,8,.12);
}

.public-showcase .ps-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 8px;
  background: #fff3e6;
  color: #a65d15;
  font-size: 11px;
  font-weight: 700;
}

.public-showcase
.ps-item[aria-pressed="true"] .ps-number {
  background: rgba(255,255,255,.18);
  color: #ffffff;
}

.public-showcase .ps-label {
  flex: 1;
  overflow-wrap: anywhere;
}

.public-showcase .ps-arrow {
  font-size: 17px;
  color: #138808;
}

.public-showcase
.ps-item[aria-pressed="true"] .ps-arrow {
  color: #ffffff;
}

/* DESKTOP FEATURED CARD */

.public-showcase .ps-card {
  background: #ffffff;
  border: 1px solid #ff9933;
  border-bottom: 2px solid #138808;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(19,136,8,.06);
}

.public-showcase .ps-photo {
  position: relative;
  aspect-ratio: 2 / 1;
  background: #eaf5e8;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.public-showcase .ps-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.public-showcase .ps-photo-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  background: #138808;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .4px;
}

.public-showcase .ps-placeholder {
  text-align: center;
  padding: 24px;
  color: #138808;
}

.public-showcase .ps-placeholder svg {
  width: 56px;
  height: 56px;
  display: block;
  margin: 0 auto 12px;
}

.public-showcase .ps-body {
  padding: 26px;
  animation: ps-enter .35s ease;
}

.public-showcase .ps-body h3 {
  margin: 0;
  font-size: clamp(24px, 3vw, 30px);
  color: #138808;
  line-height: 1.25;
  font-weight: 800;
}

.public-showcase .ps-body h3::after {
  content: "";
  display: block;
  width: 62px;
  height: 3px;
  margin-top: 16px;
  background: linear-gradient(
    to right,
    #ff9933 33.33%,
    #dddddd 33.33%,
    #dddddd 66.66%,
    #138808 66.66%
  );
}

.public-showcase
.ps-body p:not(.ps-kicker) {
  color: #58685e;
  font-size: 14px;
  line-height: 1.7;
  margin: 16px 0 0;
}

.public-showcase .ps-controls {
  display: flex;
  align-items: center;
  gap: 9px;
  border-top: 1px solid #d5e3d1;
  padding-top: 16px;
}

.public-showcase .ps-count {
  margin-right: auto;
  font-size: 13px;
  font-weight: 700;
  color: #138808;
}

.public-showcase .ps-controls button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #138808;
  background: #138808;
  color: #ffffff;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  cursor: pointer;
  font: inherit;
  font-size: 17px;
}

.public-showcase .ps-controls button:hover {
  background: #ff9933;
  border-color: #ff9933;
  color: #26332b;
}

/* ==========================================
   MOBILE DESIGN HIDDEN ON DESKTOP
========================================== */

.public-showcase .ps18-mobile {
  display: none !important;
}

/* ==========================================
   DESIGN 18 - PREMIUM STACKED CAROUSEL
========================================== */

@media screen and (max-width: 767px) {

  .public-showcase {
    padding: 38px 0 32px !important;
    overflow: hidden;
    background: linear-gradient(
      155deg,
      #fff3e6 0%,
      #ffffff 45%,
      #eaf5e8 100%
    ) !important;
  }

  .public-showcase .ps-shell {
    width: 100% !important;
    max-width: 520px !important;
    padding: 0 20px !important;
    margin: 0 auto !important;
  }

  /* SECTION HEADING */

  .public-showcase .ps-kicker {
    font-size: 10px !important;
    letter-spacing: 1.1px !important;
    margin-bottom: 12px !important;
  }

  .public-showcase .ps-heading {
    font-size: clamp(25px, 6.5vw, 34px) !important;
    line-height: 1.22 !important;
    font-weight: 800 !important;
    letter-spacing: -.6px !important;
    color: #138808 !important;
    margin: 0 !important;
  }

  .public-showcase .ps-heading::after {
    width: 64px !important;
    height: 3px !important;
    margin-top: 14px !important;
  }

  .public-showcase .ps-intro {
    font-size: 13px !important;
    line-height: 1.7 !important;
    margin: 14px 0 26px !important;
  }

  /* HIDE DESKTOP GRID */

  .public-showcase .ps18-desktop {
    display: none !important;
  }

  /* SHOW MOBILE CAROUSEL */

  .public-showcase .ps18-mobile {
    display: block !important;
    width: 100%;
    min-width: 0;
    margin: 0 auto;
  }

  /* STACKED CARD WRAPPER */

  .ps18-mobile .ps18-stack {
    position: relative;
    width: 100%;
    padding-top: 20px;
    isolation: isolate;
    touch-action: pan-y;
  }

  /* BACKGROUND GREEN CARD */

  .ps18-mobile .ps18-stack::before {
    content: "";
    position: absolute;
    top: 0;
    left: 20px;
    right: 20px;
    bottom: 20px;
    background: #dcebd7;
    border: 1px solid #c8ddc2;
    border-radius: 20px;
    z-index: -2;
  }

  /* BACKGROUND ORANGE CARD */

  .ps18-mobile .ps18-stack::after {
    content: "";
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    bottom: 10px;
    background: #fff3e6;
    border: 1px solid #f0d8be;
    border-radius: 20px;
    z-index: -1;
  }

  /* MAIN FEATURED CARD */

  .ps18-mobile .ps18-card {
    position: relative;
    width: 100%;
    min-width: 0;
    background: #ffffff;
    border: 1px solid #d5e3d1;
    border-bottom: 2px solid #138808;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 10px 28px rgba(19,136,8,.09);
  }

  /* MOBILE IMAGE */

  .ps18-mobile .ps-photo {
    position: relative;
    width: 100% !important;
    height: auto !important;
    aspect-ratio: 16 / 10 !important;
    background: #eaf5e8;
    overflow: hidden;
  }

  .ps18-mobile .ps-photo img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    object-position: center !important;
    display: block !important;
    user-select: none;
    -webkit-user-drag: none;
  }

  .ps18-mobile .ps-photo-badge {
    top: 12px !important;
    left: 12px !important;
    font-size: 9px !important;
    padding: 7px 10px !important;
    border-radius: 5px !important;
    background: #138808 !important;
    color: #ffffff !important;
  }

  /* FEATURED CONTENT */

  .ps18-mobile .ps18-content {
    padding: 20px 18px 22px;
    min-height: 150px;
    animation: ps18-enter .35s ease;
  }

  .ps18-mobile .ps18-eyebrow {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #a65d15;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .8px;
    text-transform: uppercase;
    margin: 0 0 12px;
  }

  .ps18-mobile .ps18-index {
    color: #138808;
    background: #eaf5e8;
    padding: 5px 8px;
    border-radius: 5px;
    letter-spacing: 0;
  }

  .ps18-mobile .ps18-title {
    font-size: clamp(22px, 5.8vw, 28px);
    line-height: 1.25;
    font-weight: 800;
    color: #138808;
    letter-spacing: -.4px;
    overflow-wrap: anywhere;
    margin: 0;
  }

  /* TRICOLOR DIVIDER */

  .ps18-mobile .ps18-line {
    display: flex;
    width: 54px;
    height: 3px;
    margin: 13px 0;
    overflow: hidden;
    border-radius: 3px;
  }

  .ps18-mobile .ps18-line span {
    flex: 1;
  }

  .ps18-mobile .ps18-line span:nth-child(1) {
    background: #ff9933;
  }

  .ps18-mobile .ps18-line span:nth-child(2) {
    background: #dddddd;
  }

  .ps18-mobile .ps18-line span:nth-child(3) {
    background: #138808;
  }

  .ps18-mobile .ps18-description {
    color: #58685e;
    font-size: 13px;
    font-weight: 400;
    line-height: 1.7;
    margin: 0;
  }

  /* CAROUSEL NAVIGATION */

  .ps18-mobile .ps18-navigation {
    display: grid;
    grid-template-columns:
      44px minmax(0, 1fr) 44px;
    align-items: center;
    gap: 10px;
    width: 100%;
    margin: 22px auto 0;
  }

  .ps18-mobile .ps18-nav-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 1px solid #138808;
    border-radius: 50%;
    background: #ffffff;
    color: #138808;
    font: inherit;
    font-size: 21px;
    cursor: pointer;
    transition: all .2s ease;
  }

  .ps18-mobile .ps18-nav-button--next {
    background: #138808;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(19,136,8,.14);
  }

  .ps18-mobile .ps18-nav-button:active {
    transform: scale(.94);
  }

  /* DYNAMIC SLIDE INDICATORS */

  .ps18-mobile .ps18-dots {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 2px;
    min-width: 0;
  }

  .ps18-mobile .ps18-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 28px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
  }

  .ps18-mobile .ps18-dot::after {
    content: "";
    display: block;
    width: 7px;
    height: 7px;
    background: #c5d7bf;
    border-radius: 10px;
    transition: all .25s ease;
  }

  .ps18-mobile
  .ps18-dot[aria-current="true"]::after {
    width: 16px;
    height: 7px;
    background: #138808;
  }

  /* COUNTER AND AUTOPLAY */

  .ps18-mobile .ps18-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 16px;
    padding: 12px 0 0;
    border-top: 1px solid #d5e3d1;
  }

  .ps18-mobile .ps18-counter {
    color: #138808;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
  }

  .ps18-mobile .ps18-hint {
    color: #65766c;
    font-size: 11px;
    text-align: center;
    margin: 0;
  }

  .ps18-mobile .ps18-play {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    flex-shrink: 0;
    background: #ffffff;
    color: #138808;
    border: 1px solid #d5e3d1;
    border-radius: 50%;
    font: inherit;
    font-size: 15px;
    cursor: pointer;
  }

  /* SELECT ANY INITIATIVE */

  .ps18-mobile .ps18-selector {
    display: block;
    width: 100%;
    margin-top: 18px;
  }

  .ps18-mobile .ps18-selector label {
    display: block;
    color: #58685e;
    font-size: 11px;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .ps18-mobile .ps18-select {
    width: 100%;
    min-height: 46px;
    padding: 10px 12px;
    border: 1px solid #d5e3d1;
    border-radius: 9px;
    background: #ffffff;
    color: #138808;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }

}

/* ==========================================
   SMALL MOBILE SCREENS
========================================== */

@media screen and (max-width: 375px) {

  .public-showcase {
    padding: 30px 0 26px !important;
  }

  .public-showcase .ps-shell {
    padding: 0 14px !important;
  }

  .public-showcase .ps-heading {
    font-size: 25px !important;
  }

  .public-showcase .ps-intro {
    font-size: 12px !important;
    margin-bottom: 22px !important;
  }

  .ps18-mobile .ps18-content {
    padding: 16px 14px 18px;
  }

  .ps18-mobile .ps18-title {
    font-size: 22px;
  }

  .ps18-mobile .ps18-description {
    font-size: 12px;
  }

  .ps18-mobile .ps18-navigation {
    gap: 6px;
  }

  .ps18-mobile .ps18-dot {
    width: 16px;
  }

  .ps18-mobile .ps18-hint {
    font-size: 10px;
  }

}

/* ==========================================
   ACCESSIBILITY AND ANIMATION
========================================== */

.public-showcase button:disabled {
  opacity: .4;
  cursor: default;
}

.public-showcase button:focus-visible,
.public-showcase select:focus-visible {
  outline: 2px solid #138808;
  outline-offset: 3px;
}

@keyframes ps-enter {
  from {
    opacity: .4;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes ps18-enter {
  from {
    opacity: .5;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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

  if (/welfare/i.test(name)) {
    return 'Social welfare and inclusive community development.';
  }

  return 'Public service, governance and community development in Telangana.';

}

/* ==========================================
   INITIATIVE PHOTO COMPONENT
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

      <span className="ps-photo-badge">
        PUBLIC INITIATIVE
      </span>

      {src && !failed ? (

        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
        />

      ) : (

        <div className="ps-placeholder">

          <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >

            <path d="M8 24L32 10L56 24H8ZM12 52H52M8 56H56M16 28V48M27 28V48M37 28V48M48 28V48" />

          </svg>

          Initiative photograph

        </div>

      )}

    </div>

  );

}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function HomeServicesStrip({
  services = EMPTY,
  images = PHOTOS,
  autoplay = true,
  intervalMs = 6000,
}: Props) {

  /* DYNAMIC ADMIN SERVICES */

  const names = (
    Array.isArray(services)
      ? services
      : []
  )
    .filter(
      (name): name is string =>
        typeof name === 'string' &&
        !!name.trim()
    )
    .map(name => name.trim())
.filter(
  name =>
    name.toLowerCase() !==
    'bjp organizational activities'
);

  const signature = JSON.stringify(names);

  const count = names.length;

  /* CAROUSEL STATE */

  const [active, setActive] = useState(0);

  const [paused, setPaused] = useState(false);

  const [focused, setFocused] = useState(false);

  const [hovered, setHovered] = useState(false);

  const [reduced, setReduced] = useState(false);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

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

  /* AUTOPLAY FUNCTIONALITY */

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

        setActive(i => (i + 1) % count);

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

  if (!count) return null;

  const index = active % count;

  const name = names[index];

  const src = images?.[name];

  const formatNumber = (value: number) =>
    String(value).padStart(2, '0');

  /* PREVIOUS AND NEXT */

  const move = (step: number) => {

    setPaused(true);

    setActive(
      i => (i + step + count) % count
    );

  };

  /* SELECT INITIATIVE */

  const selectInitiative = (i: number) => {

    setActive(i);

    setPaused(true);

  };

  /* ==========================================
     COMPONENT MARKUP
  ========================================== */

  return (

    <section
      className="public-showcase"
      aria-label="Public services and development initiatives"

      onMouseEnter={() => {

        if (
          window.matchMedia('(hover: hover)').matches
        ) {
          setHovered(true);
        }

      }}

      onMouseLeave={() => setHovered(false)}

      onFocusCapture={event => {

        if (
          event.target instanceof HTMLElement &&
          event.target.matches(':focus-visible')
        ) {
          setFocused(true);
        }

      }}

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

        {/* SECTION HEADER */}

        <header>

          <p className="ps-kicker">
            Public Service &amp; Governance
          </p>

          <h2 className="ps-heading">
            Public Services &amp; Development Initiatives
          </h2>

          <p className="ps-intro">
            Explore public welfare, community
            development and governance initiatives
            across Telangana.
          </p>

        </header>

        {/* =====================================
            DESKTOP LAYOUT
        ===================================== */}

        <div className="ps-grid ps18-desktop">

          {/* SERVICE LIST */}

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
                onClick={() => selectInitiative(i)}
              >

                <span className="ps-number">
                  {formatNumber(i + 1)}
                </span>

                <span className="ps-label">
                  {title}
                </span>

                <span
                  className="ps-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>

              </button>

            ))}

          </div>

          {/* DESKTOP FEATURED CARD */}

          <article className="ps-card">

            <InitiativePhoto
              key={name + src}
              src={src}
              name={name}
            />

            <div
              className="ps-body"
              key={name}
            >

              <p className="ps-kicker">
                Featured Initiative
              </p>

              <h3>{name}</h3>

              <p>{describe(name)}</p>

            </div>

            <div
              className="ps-body"
              style={{ paddingTop: 0 }}
            >

              <div className="ps-controls">

                <span className="ps-count">

                  {formatNumber(index + 1)}
                  {' / '}
                  {formatNumber(count)}

                </span>

                <button
                  type="button"
                  aria-label="Previous initiative"
                  disabled={count < 2}
                  onClick={() => move(-1)}
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next initiative"
                  disabled={count < 2}
                  onClick={() => move(1)}
                >
                  →
                </button>

                {autoplay && !reduced && count > 1 && (

                  <button
                    type="button"
                    aria-label={
                      paused
                        ? 'Play rotation'
                        : 'Pause rotation'
                    }
                    onClick={() => {

                      setFocused(false);

                      setPaused(p => !p);

                    }}
                  >

                    {paused ? '▶' : 'Ⅱ'}

                  </button>

                )}

              </div>

            </div>

          </article>

        </div>

        {/* =====================================
            DESIGN 18 - MOBILE STACKED CAROUSEL
        ===================================== */}

        <div className="ps18-mobile">

          {/* STACKED CARD */}

          <div
            className="ps18-stack"

            onTouchStart={event => {

              const touch = event.touches[0];

              touchStart.current = {
                x: touch.clientX,
                y: touch.clientY,
              };

            }}

            onTouchEnd={event => {

              const start = touchStart.current;

              touchStart.current = null;

              if (!start || count < 2) return;

              const touch = event.changedTouches[0];

              if (!touch) return;

              const dx = touch.clientX - start.x;

              const dy = touch.clientY - start.y;

              if (
                Math.abs(dx) > 45 &&
                Math.abs(dx) > Math.abs(dy) * 1.3
              ) {

                move(dx < 0 ? 1 : -1);

              }

            }}

            onTouchCancel={() => {

              touchStart.current = null;

            }}
          >

            <article className="ps18-card">

              {/* EXISTING DYNAMIC IMAGE */}

              <InitiativePhoto
                key={'mobile-' + name + src}
                src={src}
                name={name}
              />

              {/* FEATURED INITIATIVE CONTENT */}

              <div
                className="ps18-content"
                key={'content-' + name}
              >

                <div className="ps18-eyebrow">

                  <span className="ps18-index">
                    {formatNumber(index + 1)}
                  </span>

                  Featured Initiative

                </div>

                <h3 className="ps18-title">
                  {name}
                </h3>

                <div
                  className="ps18-line"
                  aria-hidden="true"
                >

                  <span />

                  <span />

                  <span />

                </div>

                <p className="ps18-description">
                  {describe(name)}
                </p>

              </div>

            </article>

          </div>

          {/* MOBILE CAROUSEL NAVIGATION */}

          <div className="ps18-navigation">

            <button
              type="button"
              className="ps18-nav-button"
              aria-label="Previous initiative"
              disabled={count < 2}
              onClick={() => move(-1)}
            >
              ←
            </button>

            {/* DYNAMIC DOT INDICATORS */}

            <div
              className="ps18-dots"
              aria-label="Choose initiative"
            >

              {names.map((title, i) => (

                <button
                  key={'dot-' + title + i}
                  type="button"
                  className="ps18-dot"
                  aria-label={`Show ${title}`}
                  aria-current={i === index}
                  onClick={() => selectInitiative(i)}
                />

              ))}

            </div>

            <button
              type="button"
              className="ps18-nav-button ps18-nav-button--next"
              aria-label="Next initiative"
              disabled={count < 2}
              onClick={() => move(1)}
            >
              →
            </button>

          </div>

          {/* COUNTER AND AUTOPLAY CONTROL */}

          <div className="ps18-footer">

            <span className="ps18-counter">

              {formatNumber(index + 1)}
              {' / '}
              {formatNumber(count)}

            </span>

            <p className="ps18-hint">

              {count > 1
                ? 'Swipe to explore initiatives'
                : 'Featured initiative'}

            </p>

            {autoplay && !reduced && count > 1 && (

              <button
                type="button"
                className="ps18-play"
                aria-label={
                  paused
                    ? 'Play rotation'
                    : 'Pause rotation'
                }
                onClick={() => {

                  setFocused(false);

                  setPaused(p => !p);

                }}
              >

                {paused ? '▶' : 'Ⅱ'}

              </button>

            )}

          </div>

          {/* DIRECT SERVICE SELECTION */}

          <div className="ps18-selector">

            <label htmlFor="ps18-service-select">
              Explore all {count} initiatives
            </label>

            <select
              id="ps18-service-select"
              className="ps18-select"
              value={index}
              onChange={event => {

                selectInitiative(
                  Number(event.target.value)
                );

              }}
            >

              {names.map((title, i) => (

                <option
                  key={'option-' + title + i}
                  value={i}
                >

                  {formatNumber(i + 1)}
                  {' — '}
                  {title}

                </option>

              ))}

            </select>

          </div>

        </div>

      </div>

    </section>

  );

}