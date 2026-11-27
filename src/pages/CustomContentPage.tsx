import { Link, useParams } from 'react-router-dom';

import { ArrowLeft } from 'lucide-react';

import { useSite } from '../main';

import {
  SiteContentSections,
  type PublishedPage,
} from '../components/SiteContentSections';

import './custom-pages.css';

export function CustomContentPage() {
  const { slug } = useParams();

  const { organization, page_content } = useSite();

  const org = organization || {};
  const content = page_content || {};

  const pages: PublishedPage[] =
    org.features?.custom_content_pages &&
    Array.isArray(content.custom_content_pages)
      ? content.custom_content_pages
      : [];

  const page = pages.find(
    (item) =>
      item.slug === slug &&
      item.published !== false
  );

  if (!page) {
    return (
      <div className="custom-page-wrap">

        <div className="custom-empty">

          <h1>Page unavailable</h1>

          <p>
            This page is currently unavailable
            or has not been published.
          </p>

          <Link
            to="/"
            className="custom-back"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

        </div>

      </div>
    );
  }

  const sections = Array.isArray(page.sections)
    ? page.sections
    : [];

  return (
    <>
      {/* Professional Page Header */}

      <div className="custom-page-wrap">

        <Link
          to="/"
          className="custom-back"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <section className="custom-hero">

          <span>
            PUBLIC SERVICE & LEADERSHIP
          </span>

          <h1>{page.title}</h1>

          {page.subtitle && (
            <p>{page.subtitle}</p>
          )}

        </section>

      </div>

      {/* Admin Managed Page Sections */}

      {sections.length > 0 ? (

        <SiteContentSections
          sections={sections}
        />

      ) : (

        <div className="custom-page-wrap">

          <div className="custom-empty">
            No content has been published
            for this page yet.
          </div>

        </div>

      )}
    </>
  );
}