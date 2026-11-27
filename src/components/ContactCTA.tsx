import { Link } from 'react-router-dom';

import {
  MessageCircle,
  ArrowRight,
} from 'lucide-react';

const CSS = String.raw`

.uncta,
.uncta * {
  box-sizing: border-box;
}

.uncta {
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    120deg,
    #102e24 0%,
    #153c30 55%,
    #285c45 100%
  );
  color: #ffffff;
}

.uncta::before {
  content: "";
  position: absolute;
  width: 350px;
  height: 350px;
  right: -100px;
  top: -180px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
  pointer-events: none;
}

.uncta::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(
    to right,
    #ff9933 33.33%,
    #ffffff 33.33%,
    #ffffff 66.66%,
    #138808 66.66%
  );
}

.uncta__wrap {
  position: relative;
  width: min(100% - 64px, 1320px);
  margin: auto;
  padding: 65px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

.uncta__info {
  display: flex;
  align-items: center;
  gap: 25px;
}

.uncta__icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  border-radius: 18px;
}

.uncta__icon svg {
  width: 36px;
  height: 36px;
  color: #e8bf85;
  stroke-width: 1.7;
}

.uncta__eyebrow {
  margin: 0 0 12px;
  color: #e8bf85;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.uncta__title {
  margin: 0;
  font-size: clamp(28px, 3.2vw, 42px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: #ffffff;
}

.uncta__text {
  margin: 12px 0 0;
  max-width: 680px;
  font-size: 15px;
  line-height: 1.8;
  color: #dce8df;
}

.uncta__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-shrink: 0;
  padding: 17px 28px;
  min-width: 180px;
  border: 1px solid #ffffff;
  border-radius: 10px;
  background: #ffffff;
  color: #153c30;
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    box-shadow 0.25s ease;
}

.uncta__button:hover {
  transform: translateY(-3px);
  background: #fff3df;
  border-color: #fff3df;
  color: #153c30;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.uncta__button svg {
  width: 18px;
  height: 18px;
  transition: transform 0.25s ease;
}

.uncta__button:hover svg {
  transform: translateX(4px);
}

.uncta__button:focus-visible {
  outline: 3px solid #ff9933;
  outline-offset: 5px;
}

/* TABLET RESPONSIVE */

@media (max-width: 900px) {

  .uncta__wrap {
    width: min(100% - 48px, 1320px);
    padding: 50px 0;
    gap: 25px;
  }

  .uncta__info {
    gap: 18px;
  }

  .uncta__icon {
    width: 62px;
    height: 62px;
  }

}

/* MOBILE RESPONSIVE */

@media (max-width: 700px) {

  .uncta__wrap {
    width: calc(100% - 40px);
    padding: 42px 0;
    flex-direction: column;
    align-items: flex-start;
  }

  .uncta__info {
    align-items: flex-start;
    gap: 16px;
  }

  .uncta__icon {
    width: 50px;
    height: 50px;
    border-radius: 12px;
  }

  .uncta__icon svg {
    width: 26px;
    height: 26px;
  }

  .uncta__eyebrow {
    font-size: 10px;
    line-height: 1.6;
  }

  .uncta__title {
    font-size: 29px;
  }

  .uncta__text {
    font-size: 14px;
    line-height: 1.7;
  }

  .uncta__button {
    width: 100%;
  }

}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {

  .uncta__button,
  .uncta__button svg {
    transition: none;
  }

  .uncta__button:hover,
  .uncta__button:hover svg {
    transform: none;
  }

}

`;

export default function ContactCTA() {

  return (

    <section
      className="uncta"
      id="home-contact"
      aria-labelledby="uncta-title"
    >

      <style>{CSS}</style>

      <div className="uncta__wrap">

        {/* Contact Information */}

        <div className="uncta__info">

          {/* Public Engagement Icon */}

          <div className="uncta__icon">

            <MessageCircle aria-hidden="true" />

          </div>

          {/* Contact Content */}

          <div>

            <p className="uncta__eyebrow">
              CITIZEN ENGAGEMENT & PUBLIC SERVICE
            </p>

            <h2
              className="uncta__title"
              id="uncta-title"
            >
              Your Voice Matters
            </h2>

            <p className="uncta__text">
              Connect with us to share your concerns,
              suggestions and public service inquiries.
            </p>

          </div>

        </div>

        {/* Contact Button */}

        <Link
          className="uncta__button"
          to="/contact"
        >

          Get in Touch

          <ArrowRight aria-hidden="true" />

        </Link>

      </div>

    </section>

  );

}