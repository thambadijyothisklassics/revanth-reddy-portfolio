import { useState } from 'react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  showPropertySearch?: boolean;
  showContactButton?: boolean;
  reviewRating?: number | string;
  reviewCount?: number | string;
}

/* ==========================================
   DESIGN 02 - PREMIUM LEADERSHIP
   DEDICATED MOBILE RESPONSIVE CSS
========================================== */

const HERO_CSS = String.raw`

/* ==========================================
   DESKTOP VIEW
========================================== */

.rr-mobile-hero {
  display: none !important;
}

/* ==========================================
   MOBILE VIEW
========================================== */

@media screen and (max-width: 767px) {

  /* HIDE ORIGINAL DESKTOP HERO */

  .congress-hero.rr-desktop-hero {
    display: none !important;
  }

  /* MOBILE HERO MAIN SECTION */

  section.rr-mobile-hero {
    position: relative;
    display: block !important;
    width: 100%;
    max-width: 100%;
    min-height: 0;
    height: auto;
    margin: 0;
    padding: 22px 0 0;
    overflow: hidden;
    box-sizing: border-box;

    background: linear-gradient(
      155deg,
      #fff3e6 0%,
      #ffffff 43%,
      #eaf5e8 100%
    );
  }

  .rr-mobile-hero *,
  .rr-mobile-hero *::before,
  .rr-mobile-hero *::after {
    box-sizing: border-box;
  }

  /* MOBILE CONTAINER */

  .rr-mobile-container {
    position: relative;
    width: 100%;
    max-width: 480px;
    padding: 0 20px;
    margin: 0 auto;
    text-align: center;
  }

  /* ==========================================
     TOP LABEL
  ========================================== */

  .rr-mobile-eyebrow {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    max-width: 100%;
    padding: 8px 13px;
    margin: 0 auto 16px;

    background: #ffffff;
    border: 1px solid #dce8d8;
    border-radius: 50px;

    color: #138808;
    font-size: 10px;
    font-weight: 700;
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-align: center;
  }

  .rr-mobile-eyebrow-dot {
    display: inline-block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;

    background: #ff9933;
    border-radius: 50%;

    box-shadow:
      0 0 0 4px rgba(255, 153, 51, 0.13);
  }

  /* ==========================================
     MAIN HEADING
  ========================================== */

  .rr-mobile-title {
    display: block;
    width: 100%;
    margin: 0 auto 14px;
    padding: 0;

    color: #202c24;
    font-size: clamp(27px, 7.4vw, 38px);
    font-weight: 800;
    line-height: 1.16;
    letter-spacing: -0.8px;
    text-align: center;
  }

  .rr-mobile-title > span {
    display: block;
    width: 100%;
    font-size: inherit;
    line-height: inherit;
    overflow-wrap: break-word;
    text-wrap: balance;
  }

  .rr-mobile-title-highlight {
    color: #138808;
  }

  /* ==========================================
     PORTRAIT SECTION
  ========================================== */

  .rr-mobile-visual {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    width: 100%;
    max-width: 340px;
    height: auto;
    margin: 0 auto 14px;
    padding: 0;

    isolation: isolate;
  }

  .rr-mobile-photo-wrap {
    position: relative;
    display: flex;
    align-items: flex-end;
    justify-content: center;

    width: 100%;
    max-width: 300px;
    height: clamp(220px, 34svh, 310px);

    margin: 0 auto;
    overflow: visible;
  }

  /* SOFT BACKGROUND CIRCLE */

  .rr-mobile-portrait-circle {
    position: absolute;
    left: 50%;
    top: 50%;

    width: 88%;
    aspect-ratio: 1 / 1;

    transform: translate(-50%, -50%);

    background: linear-gradient(
      145deg,
      #fff3e6,
      #ffffff,
      #eaf5e8
    );

    border: 1px solid #dce8d8;
    border-radius: 50%;

    box-shadow:
      0 0 0 10px rgba(255, 255, 255, 0.5);

    z-index: 0;
  }

  /* FULL IMAGE - NO CROPPING */

  .rr-mobile-portrait {
    position: relative;
    display: block;

    width: 100%;
    max-width: 290px;
    height: 100%;
    max-height: 100%;

    margin: 0 auto;
    padding: 0;

    object-fit: contain;
    object-position: center bottom;

    border: none;
    border-radius: 0;

    transform: none;
    clip-path: none;

    z-index: 1;
  }

  /* ==========================================
     PORTRAIT NAME
  ========================================== */

  .rr-mobile-name {
    position: relative;
    width: 100%;
    margin: 0;
    padding: 12px 0 0;

    text-align: center;
    z-index: 2;
  }

  .rr-mobile-name h2 {
    color: #138808;
    font-size: clamp(20px, 5.6vw, 26px);
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.4px;

    margin: 0 0 5px;
    padding: 0;
  }

  .rr-mobile-name p {
    color: #65766c;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.5;

    margin: 0;
    padding: 0;
  }

  /* SMALL TRICOLOR LINE */

  .rr-mobile-name-line {
    display: flex;
    width: 54px;
    height: 3px;
    margin: 10px auto 0;

    border-radius: 4px;
    overflow: hidden;
  }

  .rr-mobile-name-line span {
    flex: 1;
  }

  .rr-mobile-name-line span:nth-child(1) {
    background: #ff9933;
  }

  .rr-mobile-name-line span:nth-child(2) {
    background: #ffffff;
  }

  .rr-mobile-name-line span:nth-child(3) {
    background: #138808;
  }

  /* ==========================================
     DESCRIPTION BELOW PORTRAIT
  ========================================== */

  .rr-mobile-description {
    display: block;
    width: 100%;
    max-width: 390px;

    margin: 0 auto 18px;
    padding: 0;

    color: #58685e;
    font-size: 14px;
    font-weight: 400;
    line-height: 1.7;
    text-align: center;
  }

  /* ==========================================
     ACTION BUTTONS
  ========================================== */

  .rr-mobile-buttons {
    display: grid;
    grid-template-columns:
      repeat(2, minmax(0, 1fr));

    width: 100%;
    max-width: 380px;
    gap: 12px;

    margin: 0 auto 16px;
    padding: 0;
  }

  .rr-mobile-buttons--single {
    grid-template-columns: minmax(0, 1fr);
    max-width: 220px;
  }

  .rr-mobile-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;

    width: 100%;
    min-width: 0;
    min-height: 46px;

    padding: 12px 10px;
    margin: 0;

    font-size: 14px;
    font-weight: 700;
    line-height: 1.4;

    border-radius: 9px;
    text-align: center;
    text-decoration: none;

    transition:
      background 0.25s ease,
      color 0.25s ease,
      border-color 0.25s ease;
  }

  .rr-mobile-button--primary {
    background: #138808;
    color: #ffffff;
    border: 1px solid #138808;

    box-shadow:
      0 5px 14px rgba(19, 136, 8, 0.12);
  }

  .rr-mobile-button--secondary {
    background: #ffffff;
    color: #138808;
    border: 1px solid #138808;
  }

  .rr-mobile-button--primary:hover {
    background: #ff9933;
    border-color: #ff9933;
    color: #202c24;
  }

  .rr-mobile-button--secondary:hover {
    background: #eaf5e8;
    color: #138808;
  }

  .rr-mobile-button:focus-visible {
    outline: 2px solid #138808;
    outline-offset: 3px;
  }

  /* ==========================================
     LEADERSHIP VALUES
  ========================================== */

  .rr-mobile-values {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;

    width: 100%;
    gap: 12px;

    margin: 0 auto;
    padding: 0 0 20px;
  }

  .rr-mobile-values > span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;

    color: #365344;
    font-size: 10px;
    font-weight: 500;
    line-height: 1.5;
    white-space: nowrap;
  }

  .rr-mobile-values > span::before {
    content: "";
    display: inline-block;

    width: 7px;
    height: 7px;
    flex-shrink: 0;

    background: #138808;
    border-radius: 50%;
  }

  .rr-mobile-values > span:nth-child(2)::before {
    background: #ff9933;
  }

  /* ==========================================
     BOTTOM TRICOLOR BORDER
  ========================================== */

  .rr-mobile-tricolor {
    display: flex;
    width: 100%;
    height: 4px;
    margin: 0;
    padding: 0;
  }

  .rr-mobile-tricolor span {
    flex: 1;
  }

  .rr-mobile-tricolor span:nth-child(1) {
    background: #ff9933;
  }

  .rr-mobile-tricolor span:nth-child(2) {
    background: #ffffff;
  }

  .rr-mobile-tricolor span:nth-child(3) {
    background: #138808;
  }

}

/* ==========================================
   SMALL MOBILE: 320px - 375px
========================================== */

@media screen and (max-width: 375px) {

  section.rr-mobile-hero {
    padding-top: 16px;
  }

  .rr-mobile-container {
    padding: 0 14px;
  }

  .rr-mobile-eyebrow {
    font-size: 9px;
    letter-spacing: 0.4px;
    padding: 7px 10px;
    margin-bottom: 12px;
  }

  .rr-mobile-title {
    font-size: 26px;
    margin-bottom: 10px;
  }

  .rr-mobile-photo-wrap {
    max-width: 250px;
    height: clamp(180px, 31svh, 235px);
  }

  .rr-mobile-name {
    padding-top: 8px;
  }

  .rr-mobile-name h2 {
    font-size: 20px;
  }

  .rr-mobile-name p {
    font-size: 11px;
  }

  .rr-mobile-description {
    font-size: 13px;
    line-height: 1.6;
    margin-bottom: 14px;
  }

  .rr-mobile-buttons {
    gap: 10px;
    margin-bottom: 12px;
  }

  .rr-mobile-button {
    min-height: 44px;
    font-size: 13px;
  }

  .rr-mobile-values {
    gap: 8px;
    padding-bottom: 16px;
  }

  .rr-mobile-values > span {
    font-size: 9px;
    gap: 4px;
  }

}

/* ==========================================
   LARGE MOBILE: 431px - 767px
========================================== */

@media screen and (min-width: 431px)
and (max-width: 767px) {

  section.rr-mobile-hero {
    padding-top: 26px;
  }

  .rr-mobile-container {
    padding: 0 24px;
  }

  .rr-mobile-title {
    font-size: 38px;
  }

  .rr-mobile-photo-wrap {
    max-width: 330px;
    height: clamp(240px, 36svh, 330px);
  }

  .rr-mobile-portrait {
    max-width: 320px;
  }

  .rr-mobile-description {
    font-size: 15px;
  }

  .rr-mobile-values > span {
    font-size: 11px;
  }

}

/* ==========================================
   REDUCED MOTION ACCESSIBILITY
========================================== */

@media (prefers-reduced-motion: reduce) {

  .rr-mobile-button {
    transition: none;
  }

}

`;

/* ==========================================
   HERO SECTION COMPONENT
========================================== */

export default function HeroSection({
  eyebrow = 'PUBLIC SERVICE & LEADERSHIP',

  title = 'Serving people.\nBuilding tomorrow.',

  subtitle = 'Committed to public service, community welfare, citizen engagement and development initiatives across Telangana.',

  showContactButton = true,

}: HeroSectionProps) {

  const [imageError, setImageError] =
    useState(false);

  const titleLines = title
    .replace(
      /Serving people\.\s+Building tomorrow\./i,
      'Serving people.\nBuilding tomorrow.'
    )
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const revanthReddy =
    `${import.meta.env.BASE_URL}images/revanth-reddy.png`;

  return (

    <>

      <style>{HERO_CSS}</style>

      {/* =====================================
          ORIGINAL DESKTOP HERO
          DESKTOP DESIGN RETAINED
      ===================================== */}

      <section
        className="congress-hero rr-desktop-hero"
        aria-label="Homepage introduction"
      >

        {/* DECORATIVE BACKGROUND */}

        <div
          className="congress-hero__orange-shape"
          aria-hidden="true"
        />

        <div
          className="congress-hero__green-shape"
          aria-hidden="true"
        />

        <div
          className="congress-hero__circle"
          aria-hidden="true"
        />

        <div className="congress-hero__container">

          {/* DESKTOP CONTENT */}

          <div className="congress-hero__content">

            <div className="congress-hero__eyebrow">

              <span
                className="congress-hero__dot"
                aria-hidden="true"
              />

              {eyebrow}

            </div>

            {/* DESKTOP HEADING */}

            <h1 className="congress-hero__title">

              {titleLines.map((line, index) => (

                <span
                  key={index}
                  className={
                    index === 1
                      ? 'congress-hero__highlight'
                      : ''
                  }
                >

                  {line}

                </span>

              ))}

            </h1>

            {/* DESKTOP DESCRIPTION */}

            <p className="congress-hero__description">

              {subtitle}

            </p>

            {/* DESKTOP BUTTONS */}

            <div className="congress-hero__buttons">

              <Link
                to="/about"
                className="congress-hero__button congress-hero__button--primary"
              >

                About Us

                <span aria-hidden="true">
                  →
                </span>

              </Link>

              {showContactButton && (

                <Link
                  to="/contact"
                  className="congress-hero__button congress-hero__button--secondary"
                >

                  Contact Us

                </Link>

              )}

            </div>

            {/* DESKTOP VALUES */}

            <div className="congress-hero__values">

              <span>Public Service</span>

              <span>Community</span>

              <span>Development</span>

            </div>

          </div>

          {/* DESKTOP PORTRAIT */}

          <div className="congress-hero__visual">

            <div
              className="congress-hero__portrait-circle"
              aria-hidden="true"
            />

            {!imageError && (

              <img
                src={revanthReddy}
                alt="Anumula Revanth Reddy"
                className="congress-hero__portrait"
                fetchPriority="high"
                decoding="async"
                onError={() => setImageError(true)}
              />

            )}

            {!imageError && (

              <div className="congress-hero__name-card">

                <h2>A. Revanth Reddy</h2>

                <p>Telangana Leadership</p>

              </div>

            )}

          </div>

        </div>

        {/* DESKTOP TRICOLOR */}

        <div
          className="congress-hero__tricolor"
          aria-hidden="true"
        >

          <span />

          <span />

          <span />

        </div>

      </section>

      {/* =====================================
          DESIGN 02 - MOBILE HERO
      ===================================== */}

      <section
        className="rr-mobile-hero"
        aria-label="Homepage introduction"
      >

        <div className="rr-mobile-container">

          {/* MOBILE TOP LABEL */}

          <div className="rr-mobile-eyebrow">

            <span
              className="rr-mobile-eyebrow-dot"
              aria-hidden="true"
            />

            {eyebrow}

          </div>

          {/* MOBILE MAIN HEADING */}

          <h1 className="rr-mobile-title">

            {titleLines.map((line, index) => (

              <span
                key={index}
                className={
                  index === 1
                    ? 'rr-mobile-title-highlight'
                    : ''
                }
              >

                {line}

              </span>

            ))}

          </h1>

          {/* MOBILE PORTRAIT */}

          <div className="rr-mobile-visual">

            {!imageError && (

              <div className="rr-mobile-photo-wrap">

                <div
                  className="rr-mobile-portrait-circle"
                  aria-hidden="true"
                />

                <img
                  src={revanthReddy}
                  alt="Anumula Revanth Reddy"
                  className="rr-mobile-portrait"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageError(true)}
                />

              </div>

            )}

            {/* MOBILE NAME */}

            <div className="rr-mobile-name">

              <h2>A. Revanth Reddy</h2>

              <p>Telangana Leadership</p>

              <div
                className="rr-mobile-name-line"
                aria-hidden="true"
              >

                <span />

                <span />

                <span />

              </div>

            </div>

          </div>

          {/* DESCRIPTION BELOW IMAGE */}

          <p className="rr-mobile-description">

            {subtitle}

          </p>

          {/* MOBILE ACTION BUTTONS */}

          <div
            className={`rr-mobile-buttons ${
              !showContactButton
                ? 'rr-mobile-buttons--single'
                : ''
            }`}
          >

            <Link
              to="/about"
              className="rr-mobile-button rr-mobile-button--primary"
            >

              About Us

              <span aria-hidden="true">
                →
              </span>

            </Link>

            {showContactButton && (

              <Link
                to="/contact"
                className="rr-mobile-button rr-mobile-button--secondary"
              >

                Contact Us

              </Link>

            )}

          </div>

          {/* MOBILE LEADERSHIP VALUES */}

          <div className="rr-mobile-values">

            <span>Public Service</span>

            <span>Community</span>

            <span>Development</span>

          </div>

        </div>

        {/* MOBILE TRICOLOR BORDER */}

        <div
          className="rr-mobile-tricolor"
          aria-hidden="true"
        >

          <span />

          <span />

          <span />

        </div>

      </section>

    </>

  );

}