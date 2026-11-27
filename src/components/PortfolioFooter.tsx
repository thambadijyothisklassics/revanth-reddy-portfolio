import { Link } from 'react-router-dom';

import {
  Landmark,
  MapPin,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

import './portfolio-footer.css';

type FooterLink = {
  label: string;
  to: string;
};

const footerLinks: FooterLink[] = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'Public Services',
    to: '/services/advocate-page',
  },
  {
    label: 'Photo Gallery',
    to: '/gallery',
  },
  {
    label: 'About',
    to: '/about',
  },
  {
    label: 'Contact',
    to: '/contact',
  },
];

export function PortfolioFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="split-footer">

      {/* Tricolour Top Border */}

      <div
        className="split-footer-tricolor"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      {/* Main Footer */}

      <div className="split-footer-main">

        <div className="split-footer-container">

          <div className="split-footer-grid">

            {/* ==============================
                LEFT SIDE - ORANGE THEME
            ============================== */}

            <div className="split-footer-left">

              <Link
                to="/"
                className="split-footer-brand"
              >

                <div className="split-footer-logo">
                  <img src="/images/congress-logo.png" alt="Congress logo" className="split-footer-logo-image" />
                </div>

                <div className="split-footer-brand-text">

                  <h2>Revanth Reddy</h2>

                  <span>
                    Public Service &amp; Leadership
                  </span>

                </div>

              </Link>

              <p className="split-footer-description">

                A portfolio highlighting public service,
                citizen engagement, community welfare
                and development initiatives across
                Telangana.

              </p>

              <div className="split-footer-location">

                <MapPin
                  size={19}
                  aria-hidden="true"
                />

                <span>Telangana, India</span>

              </div>

            </div>

            {/* ==============================
                RIGHT SIDE - GREEN THEME
            ============================== */}

            <div className="split-footer-right">

              <h3>Explore Website</h3>

              <div
                className="split-footer-heading-line"
                aria-hidden="true"
              />

              {/* Navigation Links */}

              <nav
                className="split-footer-links"
                aria-label="Footer navigation"
              >

                {footerLinks.map((item) => (

                  <Link
                    key={item.to}
                    to={item.to}
                    className="split-footer-link"
                  >

                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                    />

                    <span>{item.label}</span>

                  </Link>

                ))}

              </nav>

              {/* Contact Button */}

              <Link
                to="/contact"
                className="split-footer-button"
              >

                Get in Touch

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* ==============================
          COPYRIGHT & ADMIN LOGIN
      ============================== */}

      <div className="split-footer-bottom">

        <div className="split-footer-container">

          <div className="split-footer-bottom-inner">

            <p>

              © {currentYear} Revanth Reddy Portfolio.
              All rights reserved.

            </p>

            <Link
              to="/login"
              className="split-footer-admin"
            >

              Admin Login

              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />

            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default PortfolioFooter;
