
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin } from 'lucide-react';

/* ==========================================
   HOME SHOWCASE STYLES
========================================== */

const SHOWCASE_CSS = String.raw`

.unshow,
.unshow * {
  box-sizing: border-box;
}

.unshow {
  --unshow-teal: #0e786f;
  --unshow-navy: #102b3d;
  --unshow-ink: #152b39;
  --unshow-muted: #6b7985;

  padding: 96px 0;
  color: var(--unshow-ink);
  background: #ffffff;
}

.unshow--soft {
  background: #f5f8f8;
}

.unshow__wrap {
  width: min(100% - 48px, 1240px);
  margin-inline: auto;
}

/* ==========================================
   SECTION HEADING
========================================== */

.unshow__head {
  max-width: 850px;
  margin: 0 auto 52px;
  text-align: center;
}

.unshow__eyebrow {
  display: block;
  color: var(--unshow-teal);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .24em;
  line-height: 1.5;
  text-transform: uppercase;
}

.unshow__title {
  margin: 12px auto 0;
  max-width: 850px;
  font-size: clamp(31px, 3.6vw, 50px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -.035em;
}

.unshow__description {
  margin: 17px auto 0;
  max-width: 620px;
  color: var(--unshow-muted);
  font-size: 16px;
  line-height: 1.7;
}

/* ==========================================
   CARD GRID - ORIGINAL DIMENSIONS
========================================== */

.unshow__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  align-items: stretch;
}

/* ==========================================
   DEFAULT CARD
========================================== */

.unshow__card {
  --unshow-teal: #0e786f;
  --unshow-navy: #102b3d;
  --unshow-ink: #152b39;
  --unshow-muted: #6b7985;

  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;

  border: 1px solid #e3ebed;
  border-radius: 17px;

  background: #ffffff;

  box-shadow:
    0 5px 18px rgba(21, 43, 57, .05);

  transition:
    transform .35s ease,
    box-shadow .35s ease,
    border-color .35s ease;
}

.unshow__card:hover {
  transform: translateY(-7px);
  border-color: #cbdeda;

  box-shadow:
    0 20px 40px rgba(21, 43, 57, .13);
}

/* ==========================================
   CARD IMAGE
========================================== */

.unshow__media {
  position: relative;
  display: block;

  height: 235px;
  flex-shrink: 0;

  overflow: hidden;
  background: #dbe5e7;
  text-decoration: none;
}

.unshow__image {
  display: block;
  width: 100%;
  height: 100%;

  object-fit: cover;

  transition: transform .7s ease;
}

.unshow__card:hover .unshow__image {
  transform: scale(1.08);
}

.unshow__placeholder {
  display: flex;
  height: 100%;

  align-items: center;
  justify-content: center;

  background: linear-gradient(
    135deg,
    #dae8e7,
    #a9c9c3
  );

  color: var(--unshow-teal);
}

.unshow__placeholder svg {
  width: 64px;
  height: 64px;
  opacity: .78;
}

/* ==========================================
   CATEGORY BADGE
========================================== */

.unshow__badge {
  position: absolute;
  top: 16px;
  left: 16px;

  max-width: calc(100% - 32px);
  overflow: hidden;

  padding: 7px 11px;
  border-radius: 6px;

  background: var(--unshow-navy);
  color: #ffffff;

  font-size: 11px;
  font-style: normal;
  font-weight: 800;

  white-space: nowrap;
  text-overflow: ellipsis;
}

.unshow__media-count {
  position: absolute;
  bottom: 12px;
  right: 12px;

  padding: 6px 10px;
  border-radius: 6px;

  background: rgba(16, 43, 61, .88);
  color: #ffffff;

  font-size: 11px;
  font-weight: 700;
}

/* ==========================================
   CARD BODY
========================================== */

.unshow__body {
  display: flex;
  flex: 1;
  flex-direction: column;

  padding: 23px;
}

.unshow__kind {
  display: block;
  min-height: 18px;

  color: var(--unshow-muted);

  font-size: 12px;
  line-height: 1.5;
}

.unshow__name {
  margin: 5px 0 0;

  font-size: 19px;
  font-weight: 800;
  line-height: 1.32;

  overflow-wrap: anywhere;
}

.unshow__price {
  margin: 10px 0 0;

  color: var(--unshow-teal);

  font-size: 22px;
  font-weight: 800;
  line-height: 1.35;
}

.unshow__rate {
  display: block;
  margin: 5px 0 0;

  color: #6b7985;
  font-size: 12px;
}

/* ==========================================
   LOCATION AND META
========================================== */

.unshow__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  gap: 10px 17px;
  margin: 17px 0 0;
  padding-top: 14px;

  border-top: 1px solid #e7eeee;

  color: #617481;
  font-size: 12px;
}

.unshow__meta-item {
  display: inline-flex;
  align-items: center;

  gap: 6px;
  min-width: 0;
}

.unshow__meta-item svg {
  width: 15px;
  height: 15px;

  color: var(--unshow-teal);
  flex-shrink: 0;
}

/* ==========================================
   CARD DESCRIPTION
========================================== */

.unshow__desc {
  display: -webkit-box;

  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;

  overflow: hidden;

  margin: 14px 0 0;

  color: var(--unshow-muted);

  font-size: 13px;
  line-height: 1.7;
}

.unshow__extras {
  margin-top: 12px;

  color: var(--unshow-muted);
  font-size: 12px;
}

/* ==========================================
   EXPLORE INITIATIVE LINK
========================================== */

.unshow__link {
  display: inline-flex;

  gap: 8px;

  align-items: center;
  align-self: flex-start;

  margin-top: auto;
  padding-top: 20px;

  color: var(--unshow-teal);

  font-size: 13px;
  font-weight: 800;

  text-decoration: none;
}

.unshow__link:hover {
  text-decoration: underline;
}

.unshow__link svg {
  height: 16px;
  width: 16px;

  transition: transform .2s;
}

.unshow__link:hover svg {
  transform: translateX(4px);
}

/* ==========================================
   SECTION FOOTER
========================================== */

.unshow__footer {
  display: flex;
  justify-content: center;

  margin-top: 38px;
}

.unshow__all {
  display: inline-flex;
  align-items: center;

  gap: 9px;

  color: var(--unshow-teal);

  font-size: 14px;
  font-weight: 800;

  text-decoration: none;
}

.unshow__all:hover {
  text-decoration: underline;
}

.unshow__all svg {
  width: 17px;
  height: 17px;
}

/* ==========================================
   EMPTY STATE
========================================== */

.unshow__empty {
  padding: 28px;

  border: 1px dashed #c8d8d7;
  border-radius: 12px;

  text-align: center;

  color: #60727e;
  background: rgba(255, 255, 255, .75);

  font-size: 14px;
}

/* ==========================================
   CONGRESS THEME
   HOME PUBLIC SERVICES SECTION
========================================== */

#home-custom-advocate-page {
  --unshow-teal: #138808;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  background: linear-gradient(
    135deg,
    #f6eee2 0%,
    #eef3eb 38%,
    #f8faf5 65%,
    #e4efdf 100%
  );
}

/* ==========================================
   DECORATIVE BACKGROUND CURVES
========================================== */

#home-custom-advocate-page::before {
  content: "";

  position: absolute;
  top: -220px;
  left: -180px;

  width: 480px;
  height: 480px;

  border: 1.5px dashed rgba(255, 153, 51, .45);
  border-radius: 50%;

  pointer-events: none;
  z-index: -1;
}

#home-custom-advocate-page::after {
  content: "";

  position: absolute;
  bottom: -230px;
  right: -180px;

  width: 520px;
  height: 520px;

  border: 1.5px dashed rgba(19, 136, 8, .35);
  border-radius: 50%;

  pointer-events: none;
  z-index: -1;
}

#home-custom-advocate-page .unshow__wrap {
  position: relative;
  z-index: 1;
}

/* ==========================================
   SECTION TITLE THEME
========================================== */

#home-custom-advocate-page .unshow__eyebrow {
  color: #138808;
}

#home-custom-advocate-page .unshow__title {
  color: #142c42;
}

/* ==========================================
   REFERENCE STYLE ROUNDED CARDS
========================================== */

#home-custom-advocate-page .unshow__card {
  --card-accent: #138808;
  --unshow-teal: #138808;

  position: relative;

  display: flex;
  flex-direction: column;

  min-width: 0;

  border: 1px solid var(--card-accent);
  border-radius: 28px;

  background: #ffffff;

  overflow: hidden;

  box-shadow:
    0 0 0 1px var(--card-accent),
    0 6px 18px rgba(21, 60, 48, .06);

  transition:
    transform .35s ease,
    box-shadow .35s ease;
}

/* ==========================================
   CARD 1 - SAFFRON BORDER
========================================== */

#home-custom-advocate-page
.unshow__card:nth-child(3n + 1) {
  --card-accent: #ff9933;
}

/* ==========================================
   CARD 2 - WHITE / SAGE BORDER
========================================== */

#home-custom-advocate-page
.unshow__card:nth-child(3n + 2) {
  --card-accent: #aebfa9;
}

/* ==========================================
   CARD 3 - GREEN BORDER
========================================== */

#home-custom-advocate-page
.unshow__card:nth-child(3n + 3) {
  --card-accent: #138808;
}

/* ==========================================
   REMOVE OLD CARD DECORATIONS
========================================== */

#home-custom-advocate-page .unshow__card::before,
#home-custom-advocate-page .unshow__card::after {
  content: none;
  display: none;
}

/* ==========================================
   IMAGE BORDER SEPARATOR
========================================== */

#home-custom-advocate-page .unshow__media {
  position: relative;
  overflow: hidden;
}

#home-custom-advocate-page .unshow__media::after {
  content: "";

  position: absolute;

  bottom: 0;
  left: 0;
  right: 0;

  height: 2px;

  background: var(--card-accent);

  pointer-events: none;
  z-index: 2;
}

/* ==========================================
   WHITE CARD CONTENT
========================================== */

#home-custom-advocate-page .unshow__body {
  background: #ffffff;
}

/* ==========================================
   CATEGORY BADGE THEME
========================================== */

#home-custom-advocate-page .unshow__badge {
  background: #153c30;
  color: #ffffff;

  border-radius: 6px;

  box-shadow:
    inset 3px 0 0 var(--card-accent);
}

/* ==========================================
   CARD TEXT THEME
========================================== */

#home-custom-advocate-page .unshow__name {
  color: #142c42;
}

#home-custom-advocate-page .unshow__kind {
  color: #6b7985;
}

#home-custom-advocate-page .unshow__price {
  color: #138808;
}

#home-custom-advocate-page .unshow__desc {
  color: #65736a;
}

#home-custom-advocate-page .unshow__meta-item svg {
  color: #138808;
}

/* ==========================================
   GREEN ACTION LINKS
========================================== */

#home-custom-advocate-page .unshow__link,
#home-custom-advocate-page .unshow__all {
  color: #138808;
}

#home-custom-advocate-page .unshow__link:hover,
#home-custom-advocate-page .unshow__all:hover {
  color: #0d6506;
}

/* ==========================================
   PROFESSIONAL HOVER EFFECT
========================================== */

#home-custom-advocate-page .unshow__card:hover {
  transform: translateY(-7px);

  border-color: var(--card-accent);

  box-shadow:
    0 0 0 1px var(--card-accent),
    0 15px 35px rgba(21, 60, 48, .14);
}

#home-custom-advocate-page
.unshow__card:hover .unshow__image {
  transform: scale(1.05);
}

/* ==========================================
   ACCESSIBILITY
========================================== */

.unshow a:focus-visible {
  outline: 2px solid #138808;
  outline-offset: -3px;
}

/* ==========================================
   TABLET RESPONSIVE
========================================== */

@media (max-width: 950px) {

  .unshow__grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));

    gap: 22px;
  }

}

/* ==========================================
   MOBILE RESPONSIVE
========================================== */

@media (max-width: 650px) {

  .unshow {
    padding: 66px 0;
  }

  .unshow__wrap {
    width: min(100% - 32px, 1240px);
  }

  .unshow__head {
    margin-bottom: 32px;
  }

  .unshow__grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .unshow__media {
    height: 230px;
  }

  .unshow__body {
    padding: 20px;
  }

  .unshow__name {
    font-size: 18px;
  }

  .unshow__title {
    font-size: 32px;
  }

  #home-custom-advocate-page .unshow__card {
    border-radius: 24px;
  }

  #home-custom-advocate-page::before,
  #home-custom-advocate-page::after {
    opacity: .5;
  }

}

/* ==========================================
   REDUCED MOTION
========================================== */

@media (prefers-reduced-motion: reduce) {

  .unshow__card,
  .unshow__image,
  .unshow__link svg {
    transition: none;
  }

  .unshow__card:hover,
  .unshow__card:hover .unshow__image,
  .unshow__link:hover svg {
    transform: none;
  }

  #home-custom-advocate-page .unshow__card:hover,
  #home-custom-advocate-page
  .unshow__card:hover .unshow__image {
    transform: none;
  }

}

`;

/* ==========================================
   CARD TYPES
========================================== */

export type CardMeta = {
  label: string | number;
  icon?: ReactNode;
};

export type ShowcaseCardProps = {
  to: string;
  title: string;
  category?: string;
  image?: string | null;
  badge?: string | null;
  price?: string | number | null;
  priceDetail?: string | null;
  description?: string | null;
  meta?: CardMeta[];
  mediaCount?: number;
  action?: string;
  children?: ReactNode;
};

/* ==========================================
   SHOWCASE CARD COMPONENT
========================================== */

export function ShowcaseCard({
  to,
  title,
  category,
  image,
  badge,
  price,
  priceDetail,
  description,
  meta = [],
  mediaCount,
  action = 'View details',
  children,
}: ShowcaseCardProps) {

  const validMeta = meta.filter(
    (item) =>
      item.label !== '' &&
      item.label != null
  );

  return (

    <article className="unshow__card">

      <style>{SHOWCASE_CSS}</style>

      {/* CARD IMAGE */}

      <Link
        className="unshow__media"
        to={to}
        aria-label={`View ${title}`}
      >

        {image ? (

          <img
            className="unshow__image"
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
          />

        ) : (

          <span className="unshow__placeholder">

            <Building2 aria-hidden="true" />

          </span>

        )}

        {/* CATEGORY BADGE */}

        {badge && (

          <span className="unshow__badge">
            {badge}
          </span>

        )}

        {/* MEDIA COUNT */}

        {Boolean(mediaCount) && (

          <span className="unshow__media-count">
            {mediaCount} media
          </span>

        )}

      </Link>

      {/* CARD BODY */}

      <div className="unshow__body">

        {category && (

          <span className="unshow__kind">
            {category}
          </span>

        )}

        {/* CARD TITLE */}

        <h3 className="unshow__name">
          {title}
        </h3>

        {/* INITIATIVE LABEL */}

        <p className="unshow__price">
          {price || 'Request quotation'}
        </p>

        {priceDetail && (

          <span className="unshow__rate">
            {priceDetail}
          </span>

        )}

        {/* LOCATION INFORMATION */}

        {validMeta.length > 0 && (

          <div className="unshow__meta">

            {validMeta.map((item, index) => (

              <span
                key={`${String(item.label)}-${index}`}
                className="unshow__meta-item"
              >

                {item.icon}
                {item.label}

              </span>

            ))}

          </div>

        )}

        {/* DESCRIPTION */}

        {description && (

          <p className="unshow__desc">
            {description}
          </p>

        )}

        {/* ADDITIONAL CONTENT */}

        {children && (

          <div className="unshow__extras">
            {children}
          </div>

        )}

        {/* EXPLORE INITIATIVE */}

        <Link
          className="unshow__link"
          to={to}
        >

          {action}

          <ArrowRight aria-hidden="true" />

        </Link>

      </div>

    </article>

  );

}

/* ==========================================
   SHOWCASE SECTION TYPES
========================================== */

type ShowcaseSectionProps = {
  eyebrow: string;
  title: string;
  description?: string;
  to?: string;
  actionLabel?: string;
  tone?: 'white' | 'soft';
  children: ReactNode;
  empty?: boolean;
  emptyText?: string;
  id?: string;
};

/* ==========================================
   SHOWCASE SECTION COMPONENT
========================================== */

export function ShowcaseSection({
  eyebrow,
  title,
  description,
  to,
  actionLabel,
  tone = 'white',
  children,
  empty,
  emptyText,
  id,
}: ShowcaseSectionProps) {

  return (

    <section
      id={id}
      className={`unshow ${
        tone === 'soft' ? 'unshow--soft' : ''
      }`}
    >

      <style>{SHOWCASE_CSS}</style>

      <div className="unshow__wrap">

        {/* SECTION HEADING */}

        <div className="unshow__head">

          <span className="unshow__eyebrow">
            {eyebrow}
          </span>

          <h2 className="unshow__title">
            {title}
          </h2>

          {description && (

            <p className="unshow__description">
              {description}
            </p>

          )}

        </div>

        {/* RESPONSIVE CARD GRID */}

        {empty ? (

          <p className="unshow__empty">

            {emptyText ||
              'Explore our available work and services.'}

          </p>

        ) : (

          <div className="unshow__grid">

            {children}

          </div>

        )}

        {/* EXPLORE ALL BUTTON */}

        {to && (

          <div className="unshow__footer">

            <Link
              className="unshow__all"
              to={to}
            >

              {actionLabel || 'Explore all'}

              <ArrowRight aria-hidden="true" />

            </Link>

          </div>

        )}

      </div>

    </section>

  );

}

/* ==========================================
   EXISTING TITLE COMPONENT
========================================== */

export function Title({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {

  return (

    <div className="section-title">

      <span>{eyebrow}</span>

      <h2>{title}</h2>

    </div>

  );

}

/* ==========================================
   LOCATION HELPER
========================================== */

export function locationMeta(
  location?: string | null
): CardMeta[] {

  return location
    ? [
        {
          icon: <MapPin aria-hidden="true" />,
          label: location,
        },
      ]
    : [];

}
