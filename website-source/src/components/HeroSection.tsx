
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

export default function HeroSection({
  eyebrow = 'PUBLIC SERVICE & LEADERSHIP',
  title = 'Serving people.\nBuilding tomorrow.',
  subtitle = 'Public engagement, community welfare and local development.',
  showContactButton = true,
}: HeroSectionProps) {

  const [imageError, setImageError] =
    useState(false);

  const titleLines = title.split('\n');

  const revanthReddy =
    `${import.meta.env.BASE_URL}images/revanth-reddy.png`;

  return (
    <section
      className="congress-hero"
      aria-label="Homepage introduction"
    >

      {/* Decorative Background */}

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

        {/* Left Side Content */}

        <div className="congress-hero__content">

          <div className="congress-hero__eyebrow">

            <span className="congress-hero__dot" />

            {eyebrow}

          </div>

          {/* Main Heading */}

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

          {/* Description */}

          <p className="congress-hero__description">
            {subtitle}
          </p>

          {/* Action Buttons */}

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

          {/* Leadership Values */}

          <div className="congress-hero__values">

            <span>Public Service</span>

            <span>Community</span>

            <span>Development</span>

          </div>

        </div>

        {/* Right Side Portrait */}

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

          {/* Portrait Name Card */}

          {!imageError && (

            <div className="congress-hero__name-card">

              <h2>A. Revanth Reddy</h2>

              <p>Telangana Leadership</p>

            </div>

          )}

        </div>

      </div>

      {/* Bottom Tricolor Border */}

      <div
        className="congress-hero__tricolor"
        aria-hidden="true"
      >

        <span />

        <span />

        <span />

      </div>

    </section>
  );
}
