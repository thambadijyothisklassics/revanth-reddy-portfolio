import { useState } from 'react';

import {
  NavLink,
  Outlet,
  useLocation,
} from 'react-router-dom';

import {
  Landmark,
  Mail,
  Menu,
  Phone,
  X,
  MapPin,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';

import { useSite } from '../main';

import {
  FoundationHomeHighlights,
} from './FoundationHomeHighlights';

const CSS = String.raw`

/* ==========================================
   PUBLIC PORTFOLIO HEADER
========================================== */

.portfolio-top {
  background: #153c30;
  color: #ffffff;
  padding: 10px 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
}

.portfolio-top__contact {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
}

.portfolio-top__contact a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #ffffff;
  text-decoration: none;
}

.portfolio-top svg {
  width: 14px;
  height: 14px;
}

.org-public-header {
  background: #ffffff;
  border-bottom: 1px solid #e3e9df;
}

.org-public-header .brand {
  color: #153c30;
  gap: 12px;
}

.org-public-header .brand > svg {
  color: #138808;
  width: 36px;
  height: 36px;
}

.org-public-header .brand b {
  font-size: 22px;
  font-weight: 800;
}

.org-public-header .brand small {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: #65766c;
  margin-top: 4px;
}

.org-primary-nav a {
  font-weight: 650;
  transition: color .25s ease,
              background .25s ease;
}

.org-primary-nav a:hover {
  color: #138808;
}

.org-primary-nav a.active {
  color: #138808;
  background: #edf5e9;
}

.org-primary-nav .nav-cta {
  background: #153c30;
  color: #ffffff;
  border-radius: 8px;
  padding: 12px 22px;
}

.org-primary-nav .nav-cta:hover,
.org-primary-nav .nav-cta.active {
  background: #285c45;
  color: #ffffff;
}

/* ==========================================
   PROFESSIONAL FOOTER
========================================== */

.portfolio-footer,
.portfolio-footer * {
  box-sizing: border-box;
}

.portfolio-footer {
  display: block;
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
  background: #102e24;
  color: #ffffff;
  border: none;
}

.portfolio-footer::before {
  content: "";
  display: block;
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

.portfolio-footer__wrap {
  width: min(100% - 64px, 1320px);
  margin: auto;
  padding: 65px 0 30px;
}

.portfolio-footer__grid {
  display: grid;
  grid-template-columns:
    1.5fr 1fr 1fr;
  gap: 65px;
  align-items: start;
}

.portfolio-footer__brand {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.portfolio-footer__logo {
  width: 58px;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 14px;
  background: rgba(255,255,255,.07);
  border: 1px solid rgba(255,255,255,.12);
}

.portfolio-footer__logo svg {
  width: 30px;
  height: 30px;
  color: #e8bf85;
}

.portfolio-footer__brand h2 {
  margin: 0;
  color: #ffffff;
  font-size: 25px;
  font-weight: 800;
}

.portfolio-footer__brand small {
  display: block;
  color: #e8bf85;
  font-size: 12px;
  margin-top: 6px;
}

.portfolio-footer__description {
  max-width: 420px;
  margin: 0;
  color: #bfcfc5;
  font-size: 14px;
  line-height: 1.9;
}

.portfolio-footer__heading {
  margin: 0 0 24px;
  color: #ffffff;
  font-size: 18px;
  font-weight: 750;
}

.portfolio-footer__heading::after {
  content: "";
  display: block;
  width: 35px;
  height: 3px;
  background: #e8bf85;
  border-radius: 4px;
  margin-top: 12px;
}

.portfolio-footer__links {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.portfolio-footer__links a {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  width: fit-content;
  color: #cbd9d0;
  font-size: 14px;
  text-decoration: none;
  transition: color .25s ease,
              transform .25s ease;
}

.portfolio-footer__links a:hover {
  color: #e8bf85;
  transform: translateX(4px);
}

.portfolio-footer__links svg {
  width: 14px;
  height: 14px;
  color: #e8bf85;
}

/* CONTACT INFORMATION */

.portfolio-footer__contact {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.portfolio-footer__contact-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: #cbd9d0;
  font-size: 14px;
  line-height: 1.7;
}

.portfolio-footer__contact-item svg {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
  color: #e8bf85;
  margin-top: 3px;
}

.portfolio-footer__contact-item a {
  color: #cbd9d0;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.portfolio-footer__contact-item a:hover {
  color: #e8bf85;
}

/* CONTACT BUTTON */

.portfolio-footer__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: fit-content;
  margin-top: 25px;
  padding: 12px 20px;
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 8px;
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  transition: background .25s ease,
              color .25s ease;
}

.portfolio-footer__button:hover {
  background: #ffffff;
  color: #153c30;
}

.portfolio-footer__button svg {
  width: 16px;
  height: 16px;
}

/* FOOTER BOTTOM */

.portfolio-footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 50px;
  padding-top: 25px;
  border-top: 1px solid rgba(255,255,255,.13);
}

.portfolio-footer__bottom p {
  margin: 0;
  color: #a9bdb0;
  font-size: 12px;
  line-height: 1.7;
}

.portfolio-footer__admin {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #bfcfc5;
  font-size: 12px;
  text-decoration: none;
}

.portfolio-footer__admin:hover {
  color: #e8bf85;
}

.portfolio-footer__admin svg {
  width: 13px;
  height: 13px;
}

.portfolio-footer a:focus-visible {
  outline: 2px solid #e8bf85;
  outline-offset: 5px;
}

/* ==========================================
   TABLET RESPONSIVE
========================================== */

@media (max-width: 1024px) {

  .portfolio-footer__grid {
    grid-template-columns: 1.3fr 1fr;
    gap: 40px;
  }

  .portfolio-footer__wrap {
    width: calc(100% - 48px);
    padding-top: 50px;
  }

}

/* ==========================================
   MOBILE RESPONSIVE
========================================== */

@media (max-width: 650px) {

  .portfolio-top {
    justify-content: center;
    text-align: center;
    padding: 10px 16px;
  }

  .portfolio-top__contact {
    justify-content: center;
    gap: 12px;
  }

  .org-public-header .brand b {
    font-size: 18px;
  }

  .org-public-header .brand small {
    font-size: 10px;
  }

  .portfolio-footer__wrap {
    width: calc(100% - 40px);
    padding: 40px 0 25px;
  }

  .portfolio-footer__grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .portfolio-footer__brand h2 {
    font-size: 23px;
  }

  .portfolio-footer__heading {
    margin-bottom: 20px;
  }

  .portfolio-footer__bottom {
    margin-top: 35px;
    flex-direction: column;
    align-items: flex-start;
  }

}

@media (prefers-reduced-motion: reduce) {

  .portfolio-footer a,
  .org-primary-nav a {
    transition: none;
  }

  .portfolio-footer__links a:hover {
    transform: none;
  }

}

`;

/* ==========================================
   PUBLIC LAYOUT COMPONENT
========================================== */

export function PublicLayout() {

  const {
    organization: o,
    custom_page_types: customTypes = [],
    page_content: p = {},
    foundation_navigation: foundationPages = [],
  } = useSite();

  const [open, setOpen] = useState(false);

  const location = useLocation();

  const f = o?.features || {};

  const visible = (
    slug: 'home' | 'about' | 'contact' | 'gallery'
  ) => p.page_visibility?.[slug] !== false;

  const portfolioName = 'Revanth Reddy';

  const portfolioTagline =
    'Public Service & Leadership';

  const currentYear = new Date().getFullYear();

  const address = [
    o?.address,
    o?.city,
    o?.state,
  ]
    .filter(
      (value) =>
        typeof value === 'string' &&
        value.trim()
    )
    .join(', ') || 'Telangana, India';

  const phone = o?.phone || '';

  const email = o?.email || '';

  const pageTypes = Array.isArray(customTypes)
    ? customTypes
    : [];

  const contentPages = Array.isArray(
    p.custom_content_pages
  )
    ? p.custom_content_pages
    : [];

  const publicServiceName = (page: any) => {

    const text = `${page.name || ''} ${page.slug || ''}`;

    return /party.services|public.services/i.test(text)
      ? 'Public Services'
      : page.name;

  };

  return (
    <>

      <style>{CSS}</style>

      {/* ===================================
          TOP INFORMATION BAR
      =================================== */}

      <div className="portfolio-top">

        <span>
          Public Service · Leadership · Telangana
        </span>

        <div className="portfolio-top__contact">

          {phone && (
            <a href={`tel:${phone}`}>
              <Phone aria-hidden="true" />
              {phone}
            </a>
          )}

          {email && (
            <a href={`mailto:${email}`}>
              <Mail aria-hidden="true" />
              {email}
            </a>
          )}

          {!phone && !email && (
            <span>
              Citizen Engagement & Community Development
            </span>
          )}

        </div>

      </div>

      {/* ===================================
          HEADER & NAVIGATION
      =================================== */}

      <header className="org-public-header">

        <NavLink
          className="brand"
          to="/"
          onClick={() => setOpen(false)}
        >

          <Landmark aria-hidden="true" />

          <b>

            {portfolioName}

            <small>
              {portfolioTagline}
            </small>

          </b>

        </NavLink>

        {/* Mobile Menu */}

        <button
          type="button"
          className="menu"
          aria-label={
            open
              ? 'Close navigation'
              : 'Open navigation'
          }
          aria-expanded={open}
          aria-controls="portfolio-navigation"
          onClick={() => setOpen(!open)}
        >

          {open ? <X /> : <Menu />}

        </button>

        <nav
          id="portfolio-navigation"
          className={`org-primary-nav ${
            open ? 'open' : ''
          }`}
          aria-label="Main website navigation"
          onClick={(event) => {
            if (
              (event.target as HTMLElement)
                .closest('a')
            ) {
              setOpen(false);
            }
          }}
        >

          {visible('home') && (
            <NavLink to="/" end>
              Home
            </NavLink>
          )}

          {/* Existing Feature Pages */}

          {f.properties && (
            <NavLink to="/properties">
              Properties
            </NavLink>
          )}

          {f.civil_services && (
            <NavLink to="/civil-works">
              Civil Works
            </NavLink>
          )}

          {f.construction_works && (
            <NavLink to="/construction-works">
              Construction Works
            </NavLink>
          )}

          {f.interior_designs && (
            <NavLink to="/interior-designs">
              Interior Design
            </NavLink>
          )}

          {f.lift_designs && (
            <NavLink to="/lift-designs">
              Lift Design
            </NavLink>
          )}

          {/* Admin Managed Public Services */}

          {f.custom_pages &&
            pageTypes.map((page: any) => (

              <NavLink
                key={page.id}
                to={`/services/${page.slug}`}
              >
                {publicServiceName(page)}
              </NavLink>

            ))}

          {/* Admin Managed Content Pages */}

          {f.custom_content_pages &&
            contentPages
              .filter(
                (page: any) =>
                  page.published &&
                  page.show_in_nav
              )
              .map((page: any) => (

                <NavLink
                  key={page.id}
                  to={`/pages/${page.slug}`}
                >
                  {page.menu_label || page.title}
                </NavLink>

              ))}

          {/* Foundation Navigation */}

          {f.foundation &&
            (Array.isArray(foundationPages)
              ? foundationPages
              : []
            )
              .filter(
                (page: any) =>
                  ![
                    'home',
                    'about-us',
                    'contact',
                  ].includes(page.slug)
              )
              .map((page: any) => (

                <NavLink
                  key={`foundation-${page.slug}`}
                  to={`/foundation/${page.slug}`}
                  className="org-foundation-link"
                >
                  {page.title}
                </NavLink>

              ))}

          {f.gallery && visible('gallery') && (
            <NavLink to="/gallery">
              Gallery
            </NavLink>
          )}

          {f.about && visible('about') && (
            <NavLink to="/about">
              About
            </NavLink>
          )}

          {f.contact && visible('contact') && (
            <NavLink
              className="nav-cta"
              to="/contact"
            >
              Contact
            </NavLink>
          )}

        </nav>

      </header>

      {/* ===================================
          MAIN WEBSITE CONTENT
      =================================== */}

      <main>

        <Outlet />

        {f.foundation &&
          location.pathname === '/' &&
          visible('home') && (

            <FoundationHomeHighlights />

          )}

      </main>

      {/* ===================================
          PROFESSIONAL FOOTER
      =================================== */}

      <footer className="portfolio-footer">

        <div className="portfolio-footer__wrap">

          <div className="portfolio-footer__grid">

            {/* COLUMN 1 — ABOUT */}

            <div>

              <div className="portfolio-footer__brand">

                <div className="portfolio-footer__logo">

                  <Landmark aria-hidden="true" />

                </div>

                <div>

                  <h2>{portfolioName}</h2>

                  <small>
                    {portfolioTagline}
                  </small>

                </div>

              </div>

              <p className="portfolio-footer__description">

                A portfolio highlighting public service,
                citizen engagement, community welfare
                and development initiatives across
                Telangana.

              </p>

            </div>

            {/* COLUMN 2 — QUICK LINKS */}

            <div>

              <h3 className="portfolio-footer__heading">

                Quick Links

              </h3>

              <div className="portfolio-footer__links">

                {visible('home') && (

                  <NavLink to="/">

                    <ArrowRight aria-hidden="true" />

                    Home

                  </NavLink>

                )}

                {f.custom_pages &&
                  pageTypes.map((page: any) => (

                    <NavLink
                      key={page.id}
                      to={`/services/${page.slug}`}
                    >

                      <ArrowRight aria-hidden="true" />

                      {publicServiceName(page)}

                    </NavLink>

                  ))}

                {f.gallery && visible('gallery') && (

                  <NavLink to="/gallery">

                    <ArrowRight aria-hidden="true" />

                    Photo Gallery

                  </NavLink>

                )}

                {f.about && visible('about') && (

                  <NavLink to="/about">

                    <ArrowRight aria-hidden="true" />

                    About

                  </NavLink>

                )}

                {f.contact && visible('contact') && (

                  <NavLink to="/contact">

                    <ArrowRight aria-hidden="true" />

                    Contact

                  </NavLink>

                )}

              </div>

            </div>

            {/* COLUMN 3 — CONTACT */}

            <div>

              <h3 className="portfolio-footer__heading">

                Connect With Us

              </h3>

              <div className="portfolio-footer__contact">

                <div className="portfolio-footer__contact-item">

                  <MapPin aria-hidden="true" />

                  <span>{address}</span>

                </div>

                {phone && (

                  <div className="portfolio-footer__contact-item">

                    <Phone aria-hidden="true" />

                    <a href={`tel:${phone}`}>

                      {phone}

                    </a>

                  </div>

                )}

                {email && (

                  <div className="portfolio-footer__contact-item">

                    <Mail aria-hidden="true" />

                    <a href={`mailto:${email}`}>

                      {email}

                    </a>

                  </div>

                )}

              </div>

              {f.contact && visible('contact') && (

                <NavLink
                  className="portfolio-footer__button"
                  to="/contact"
                >

                  Get in Touch

                  <ArrowUpRight aria-hidden="true" />

                </NavLink>

              )}

            </div>

          </div>

          {/* FOOTER COPYRIGHT */}

          <div className="portfolio-footer__bottom">

            <p>

              © {currentYear} {portfolioName} Portfolio.
              All rights reserved.

            </p>

            <a
              href="/login"
              className="portfolio-footer__admin"
            >

              Admin Login

              <ArrowUpRight aria-hidden="true" />

            </a>

          </div>

        </div>

      </footer>

    </>
  );
}