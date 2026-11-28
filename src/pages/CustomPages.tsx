import { MediaGalleryGrid } from '../components/MediaGalleryGrid';
import { FieldImageContent } from '../components/FieldImageContent';

import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from 'react';

import { Link, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  MapPin,
  MessageSquare,
  LayoutGrid,
  Landmark,
  HeartHandshake,
  GraduationCap,
  HeartPulse,
  Sprout,
  Users,
  Leaf,
  Layers,
} from 'lucide-react';

import { mediaUrl, sendInquiry } from '../api';
import { useSite } from '../main';

import './custom-pages.css';

// DEFAULT DETAIL SECTIONS

const defaultSections = [
  {
    source: 'description',
    title: 'About this service',
    style: 'paragraph',
    visible: true,
  },
  {
    source: 'custom_details',
    title: 'Our completed work',
    style: 'paragraph',
    visible: true,
  },
  {
    source: 'scope_of_work',
    title: 'Scope of work',
    style: 'bullets',
    visible: true,
  },
  {
    source: 'materials',
    title: 'Materials & workmanship',
    style: 'paragraph',
    visible: true,
  },
  {
    source: 'process',
    title: 'Working process',
    style: 'paragraph',
    visible: true,
  },
  {
    source: 'highlights',
    title: 'Project highlights',
    style: 'bullets',
    visible: true,
  },
];

const split = (v: any) =>
  String(v ?? '')
    .split(/\n|;|,/)
    .map(x => x.trim())
    .filter(Boolean);

const format = (v: any) =>
  typeof v === 'boolean'
    ? v
      ? 'Yes'
      : 'No'
    : String(v ?? '');

const labels: any = {
  location: 'Location',
  category: 'Category',
  price_label: 'Starting price',
  completed_projects: 'Completed projects',
  years_experience: 'Years of experience',
};

const extraFields = (
  item: any,
  type: any,
  where: 'show_on_card' | 'show_on_detail'
) =>
  (type.field_definitions || []).filter(
    (f: any) =>
      f[where] &&
      item.custom_fields?.[f.key] !== undefined &&
      item.custom_fields?.[f.key] !== '' &&
      item.custom_fields?.[f.key] !== null
  );

const ownFields = (
  item: any,
  where: 'show_on_card' | 'show_on_detail'
) =>
  (
    Array.isArray(item.additional_fields)
      ? item.additional_fields
      : []
  ).filter(
    (f: any) =>
      f?.label &&
      f[where] !== false &&
      (
        where === 'show_on_detail' ||
        f.show_on_card === true
      ) &&
      (
        (
          f.value !== '' &&
          f.value !== null &&
          f.value !== undefined
        ) ||
        (
          where === 'show_on_detail' &&
          (!!f.image_url || !!f.gallery?.length)
        )
      )
  );

const sectionValue = (
  item: any,
  source: string
) =>
  source.startsWith('custom:')
    ? item.custom_fields?.[source.slice(7)]
    : item[source];

// DESIGN 14 CATEGORY ICONS

function CategoryIcon({
  category,
}: {
  category: string;
}) {
  const name = category.toLowerCase();

  const Icon =
    name === 'all'
      ? LayoutGrid
      : /governance|grievance/.test(name)
      ? Landmark
      : /education|student/.test(name)
      ? GraduationCap
      : /health|medical/.test(name)
      ? HeartPulse
      : /agriculture|farmer/.test(name)
      ? Sprout
      : /women|youth/.test(name)
      ? Users
      : /environment|sustainability/.test(name)
      ? Leaf
      : /welfare|community/.test(name)
      ? HeartHandshake
      : /infrastructure|development/.test(name)
      ? Building2
      : Layers;

  return (
    <Icon
      size={25}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}

// SCROLL SELECTED CATEGORY INTO VIEW

function scrollCategory(
  slider: HTMLElement,
  button: HTMLElement
) {
  const sliderRect = slider.getBoundingClientRect();
  const buttonRect = button.getBoundingClientRect();

  slider.scrollTo({
    left:
      slider.scrollLeft +
      buttonRect.left -
      sliderRect.left -
      (slider.clientWidth - buttonRect.width) / 2,

    behavior: window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
      ? 'auto'
      : 'smooth',
  });
}

// PUBLIC SERVICES LISTING PAGE

export function CustomPages() {
  const { typeSlug } = useParams();

  const {
    custom_page_types: types = [],
    custom_page_entries: items = [],
  } = useSite();

  const type = types.find(
    (t: any) => t.slug === typeSlug
  );

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    setQuery('');
    setCategory('All');
  }, [typeSlug]);

  // DYNAMIC CATEGORIES

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          items
            .filter(
              (item: any) =>
                item.page_type_id === type?.id
            )
            .map(
              (item: any) =>
                String(item.category || '')
            )
            .filter(Boolean)
        )
      ) as string[],
    [items, type]
  );

  const allCategories = ['All', ...categories];

  // SEARCH AND CATEGORY FILTERING

  const shown = useMemo(
    () =>
      items.filter(
        (item: any) =>
          item.page_type_id === type?.id &&
          (
            category === 'All' ||
            item.category === category
          ) &&
          [
            item.name,
            item.location,
            item.category,
            item.description,
            item.short_description,
            ...Object.values(
              item.custom_fields || {}
            ),
            ...(item.additional_fields || []).map(
              (f: any) => f.value
            ),
          ]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [items, type, query, category]
  );

  if (!type) {
    return (
      <div className="custom-page-wrap">
        <h1>Page unavailable</h1>
        <p>
          This category is not enabled or published.
        </p>
      </div>
    );
  }

  return (
    <div className="public-services-background">

      <div className="custom-page-wrap public-services-listing">

        {/* EXISTING PAGE HEADING */}

        <div className="custom-hero">

          <span>
            PUBLIC SERVICE &amp; GOVERNANCE
          </span>

          <h1>
            Public Services &amp; Development Initiatives
          </h1>

          <p>
            Explore public welfare programmes,
            citizen services, community development
            and sustainable development initiatives
            across Telangana.
          </p>

        </div>

        {/* EXISTING SEARCH TOOLBAR */}

        <div className="custom-toolbar">

          <b>
            {shown.length} Public Initiative
            {shown.length === 1 ? '' : 's'}
          </b>

          {type.show_search !== false && (
            <input
              aria-label="Search listings"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search public initiatives..."
            />
          )}

        </div>

        {/* DESIGN 17 CATEGORY FILTERS */}

        {type.show_category_filter !== false &&
          categories.length > 0 && (
            <section className="ps17-wrapper">
                <style>{`
  .ps17-wrapper,
  .ps17-wrapper * {
    box-sizing: border-box;
  }

  .ps17-wrapper {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    margin: 26px 0 !important;
    padding: 0 !important;
  }

  /* SECTION HEADING */

  .ps17-wrapper .ps17-heading {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px;
    margin-bottom: 20px !important;
  }

  .ps17-wrapper .ps17-eyebrow {
    display: block !important;
    color: #138808 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    letter-spacing: 1.2px;
    margin-bottom: 7px !important;
  }

  .ps17-wrapper .ps17-heading h2 {
    color: #138808 !important;
    font-size: 26px !important;
    font-weight: 750 !important;
    line-height: 1.3 !important;
    margin: 0 0 10px !important;
  }

  .ps17-wrapper .ps17-tricolor {
    display: block !important;
    width: 75px;
    height: 3px;
    border-radius: 4px;
    background: linear-gradient(
      to right,
      #ff9933 0%,
      #ff9933 33.33%,
      #dddddd 33.33%,
      #dddddd 66.66%,
      #138808 66.66%,
      #138808 100%
    );
  }

  .ps17-wrapper .ps17-swipe {
    display: none !important;
  }

  /* DESKTOP CATEGORY GRID */

  .ps17-wrapper .ps17-navigation {
    display: grid !important;
    grid-template-columns:
      repeat(auto-fit, minmax(115px, 1fr));
    align-items: stretch !important;
    gap: 10px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  /* CATEGORY CARDS */

  .ps17-wrapper
  .ps17-navigation
  > button.ps17-tab {
    appearance: none !important;
    position: relative !important;

    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: flex-start !important;

    width: 100% !important;
    min-width: 0 !important;
    min-height: 138px !important;

    gap: 10px !important;
    padding: 15px 8px !important;
    margin: 0 !important;

    background: #ffffff !important;
    color: #138808 !important;

    border: 1px solid #d5e3d1 !important;
    border-radius: 12px !important;

    box-shadow: none !important;

    font-family: inherit !important;
    text-align: center !important;
    white-space: normal !important;

    overflow: hidden;
    cursor: pointer;

    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }

  /* ICON BOX */

  .ps17-wrapper .ps17-icon {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;

    width: 44px !important;
    height: 44px !important;
    flex-shrink: 0 !important;

    background: #fff3e6 !important;
    color: #ff9933 !important;

    border-radius: 10px !important;
  }

  .ps17-wrapper .ps17-icon svg {
    display: block !important;
    width: 24px !important;
    height: 24px !important;
    stroke: currentColor !important;
    stroke-width: 1.8 !important;
  }

  /* CATEGORY TEXT */

  .ps17-wrapper .ps17-label {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;

    width: 100% !important;
    flex: 1;

    color: #138808 !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    line-height: 1.4 !important;

    text-align: center !important;
    white-space: normal !important;
    overflow-wrap: anywhere;
  }

  /* ACTIVE CATEGORY */

  .ps17-wrapper
  .ps17-navigation
  > button.ps17-active {
    background: #eaf5e8 !important;
    border-color: #138808 !important;
  }

  .ps17-wrapper .ps17-active .ps17-icon {
    background: #d5ebd1 !important;
    color: #138808 !important;
  }

  .ps17-wrapper .ps17-indicator {
    display: none !important;
  }

  .ps17-wrapper
  .ps17-active
  .ps17-indicator {
    display: block !important;
    position: absolute !important;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: #138808 !important;
  }

  /* CATEGORY SUMMARY */

  .ps17-wrapper .ps17-summary {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    flex-wrap: wrap;
    gap: 8px;

    margin-top: 16px !important;
    padding-top: 13px !important;

    border-top: 1px solid #d5e3d1;

    color: #138808 !important;
    font-size: 13px !important;
    font-weight: 600 !important;
  }

  .ps17-wrapper .ps17-reset {
    appearance: none !important;
    background: #ffffff !important;
    color: #138808 !important;
    border: 1px solid #d5e3d1 !important;
    border-radius: 6px !important;
    padding: 7px 12px !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    cursor: pointer;
  }

  /* MOBILE RESPONSIVE DESIGN */

  @media screen and (max-width: 767px) {

    .ps17-wrapper {
      margin: 22px 0 24px !important;
    }

    .ps17-wrapper .ps17-heading {
      margin-bottom: 16px !important;
    }

    .ps17-wrapper .ps17-eyebrow {
      font-size: 10px !important;
      letter-spacing: 1px;
    }

    .ps17-wrapper .ps17-heading h2 {
      font-size: 21px !important;
      line-height: 1.3 !important;
    }

    .ps17-wrapper .ps17-swipe {
      display: inline-flex !important;
      align-items: center !important;
      color: #138808 !important;
      font-size: 10px !important;
      font-weight: 600 !important;
      white-space: nowrap !important;
      flex-shrink: 0;
    }

    /* HORIZONTAL MOBILE SLIDER */

    .ps17-wrapper .ps17-navigation {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      align-items: stretch !important;
      justify-content: flex-start !important;

      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;

      gap: 9px !important;
      padding: 2px 0 8px !important;
      margin: 0 !important;

      overflow-x: auto !important;
      overflow-y: hidden !important;

      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
      -webkit-overflow-scrolling: touch;
    }

    .ps17-wrapper
    .ps17-navigation::-webkit-scrollbar {
      display: none !important;
    }

    /* EQUAL MOBILE CARD SIZE */

    .ps17-wrapper
    .ps17-navigation
    > button.ps17-tab {
      flex: 0 0 108px !important;

      width: 108px !important;
      min-width: 108px !important;
      max-width: 108px !important;

      height: 128px !important;
      min-height: 128px !important;
      max-height: 128px !important;

      padding: 11px 7px 14px !important;
      gap: 8px !important;

      border-radius: 10px !important;

      scroll-snap-align: start;
    }

    .ps17-wrapper .ps17-icon {
      width: 38px !important;
      height: 38px !important;
      border-radius: 9px !important;
    }

    .ps17-wrapper .ps17-icon svg {
      width: 22px !important;
      height: 22px !important;
    }

    .ps17-wrapper .ps17-label {
      font-size: 11px !important;
      line-height: 1.35 !important;
    }

    .ps17-wrapper .ps17-summary {
      margin-top: 8px !important;
      padding-top: 12px !important;
      font-size: 11px !important;
    }

  }

  /* SMALL MOBILE SCREENS */

  @media screen and (max-width: 375px) {

    .ps17-wrapper .ps17-heading h2 {
      font-size: 19px !important;
    }

    .ps17-wrapper
    .ps17-navigation
    > button.ps17-tab {
      flex-basis: 100px !important;
      width: 100px !important;
      min-width: 100px !important;
      max-width: 100px !important;
    }

  }

  .ps17-wrapper button:focus-visible {
    outline: 2px solid #138808 !important;
    outline-offset: -4px;
  }

  @media (prefers-reduced-motion: reduce) {
    .ps17-wrapper * {
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }

`}</style>

              {/* CATEGORY HEADING */}

              <div className="ps17-heading">
                <div>
                  <span className="ps17-eyebrow">
                    EXPLORE INITIATIVES
                  </span>

                  <h2>Browse by Category</h2>

                  <div
                    className="ps17-tricolor"
                    aria-hidden="true"
                  />
                </div>

                <span className="ps17-swipe">
                  Swipe &rarr;
                </span>
              </div>

              {/* DYNAMIC CATEGORY NAVIGATION */}

              <nav
                className="ps17-navigation"
                aria-label="Filter public initiatives"
              >
                {allCategories.map(label => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={category === label}
                    className={
                      category === label
                        ? 'ps17-tab ps17-active'
                        : 'ps17-tab'
                    }
                    onClick={event => {
                      setCategory(label);

                      const button = event.currentTarget;
                      const slider = button.parentElement;

                      if (
                        slider &&
                        slider.scrollWidth > slider.clientWidth
                      ) {
                        scrollCategory(slider, button);
                      }
                    }}
                  >
                    <span className="ps17-icon">
                      <CategoryIcon category={label} />
                    </span>

                    <span className="ps17-label">
                      {label === 'All'
                        ? 'All Initiatives'
                        : label}
                    </span>

                    <span
                      className="ps17-indicator"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </nav>

              {/* SELECTED CATEGORY INFORMATION */}

              <div className="ps17-summary">

                <span aria-live="polite">
                  {category === 'All'
                    ? 'Showing all initiatives'
                    : category}

                  {' \u00B7 '}

                  {shown.length}

                  {shown.length === 1
                    ? ' initiative'
                    : ' initiatives'}
                </span>

                {category !== 'All' && (
                  <button
                    type="button"
                    className="ps17-reset"
                    onClick={event => {
                      setCategory('All');

                      event.currentTarget
                        .closest('.ps17-wrapper')
                        ?.querySelector('.ps17-navigation')
                        ?.scrollTo({
                          left: 0,
                          behavior: 'auto',
                        });
                    }}
                  >
                    Reset filter
                  </button>
                )}

              </div>

            </section>
          )}

        {/* EXISTING PUBLIC INITIATIVE CARDS */}

        <div className="ps-grid">

          {shown.map((item: any) => (

            <article
              className="ps-card"
              key={item.id}
            >

              <Link
                className="ps-card-image"
                to={`/services/${type.slug}/${item.slug}`}
              >

                {item.image_url ? (

                 <img
  src={mediaUrl(item.image_url)}
  alt={item.name}
  loading="lazy"
  decoding="async"
  onError={event => {
    const image = event.currentTarget;

    if (image.dataset.fallbackApplied === 'true') {
      return;
    }

    image.dataset.fallbackApplied = 'true';

    image.src = `${import.meta.env.BASE_URL}images/revanth-reddy.png`;
  }}
/>

                ) : (

                  <Building2 size={48} />

                )}

                {item.category && (

                  <span className="ps-category">
                    {item.category}
                  </span>

                )}

              </Link>

              <div className="ps-card-body">

                <div className="ps-meta">

                  {[item.category, item.location]
                    .filter(Boolean)
                    .join(' · ')}

                </div>

                <h2 className="ps-card-title">
                  {item.name}
                </h2>

                <h3 className="ps-initiative">
                  Public Initiative
                </h3>

                <div className="ps-divider" />

                {item.location && (

                  <div className="ps-location">

                    <MapPin size={15} />

                    <span>{item.location}</span>

                  </div>

                )}

                <p className="ps-description">
                  {item.short_description ||
                    item.description}
                </p>

                {(type.card_fields || [])
                  .filter(
                    (key: string) =>
                      ![
                        'category',
                        'location',
                        'price_label',
                      ].includes(key) &&
                      item[key]
                  )
                  .map((key: string) => (

                    <div
                      className="ps-extra"
                      key={key}
                    >

                      <b>{labels[key] || key}:</b>{' '}

                      {item[key]}

                      {key === 'years_experience'
                        ? ' years'
                        : ''}

                    </div>

                  ))}

                {extraFields(
                  item,
                  type,
                  'show_on_card'
                ).map((f: any) => (

                  <div
                    className="ps-extra"
                    key={f.key}
                  >

                    <b>{f.label}:</b>{' '}

                    {format(item.custom_fields[f.key])}

                  </div>

                ))}

                {ownFields(
                  item,
                  'show_on_card'
                ).map((f: any) => (

                  <div
                    className="ps-extra"
                    key={f.key}
                  >

                    <b>{f.label}:</b>{' '}

                    {format(f.value)}

                  </div>

                ))}

                <Link
                  className="ps-explore"
                  to={`/services/${type.slug}/${item.slug}`}
                >

                  Explore Initiative

                  <ArrowRight size={16} />

                </Link>

              </div>

            </article>

          ))}

        </div>

        {/* EMPTY SEARCH RESULT */}

        {!shown.length && (

          <div className="custom-empty">

            No public initiatives match your
            search or category.

          </div>

        )}

      </div>

    </div>
  );
}

// PUBLIC INITIATIVE DETAIL PAGE

export function CustomPageDetail() {

  const { typeSlug, itemSlug } = useParams();

  const {
    custom_page_types: types = [],
    custom_page_entries: items = [],
  } = useSite();

  const type = types.find(
    (t: any) => t.slug === typeSlug
  );

  const item = items.find(
    (x: any) =>
      x.slug === itemSlug &&
      x.page_type_id === type?.id
  );

  const [chosen, setChosen] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');

  const [
    preferredCallback,
    setPreferredCallback,
  ] = useState('');

  const [visit, setVisit] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setChosen(null);
    setOpen(false);
  }, [itemSlug, typeSlug]);

  if (!type || !item) {

    return (

      <div className="custom-page-wrap">

        <h1>Page unavailable</h1>

        <Link to="/">Return home</Link>

      </div>

    );

  }

  const photos = (item.media || []).filter(
    (m: any) => m.media_type === 'image'
  );

  const videos = (item.media || []).filter(
    (m: any) => m.media_type === 'video'
  );

  const docs = (item.media || []).filter(
    (m: any) =>
      !['image', 'video'].includes(m.media_type)
  );

  const cover =
    chosen ||
    photos.find((x: any) => x.is_cover) ||
    photos[0];

  const inquiryFields = type.inquiry_fields || {
    email: true,
    budget: true,
    preferred_callback: true,
    visit_preference: true,
    message: true,
  };

  const visible = (key: string) =>
    inquiryFields[key] !== false;

  // SUBMIT INQUIRY

  const submit = async (e: FormEvent) => {

    e.preventDefault();

    setBusy(true);
    setFeedback('');

    try {

      await sendInquiry({

        custom_page_entry_id: item.id,

        name,
        phone,

        ...(visible('email')
          ? { email }
          : {}),

        ...(visible('budget')
          ? { budget }
          : {}),

        ...(visible('preferred_callback')
          ? { preferred_callback: preferredCallback }
          : {}),

        ...(visible('visit_preference')
          ? { visit_preference: visit }
          : {}),

        ...(visible('message')
          ? { message }
          : {}),

        requirement_type: `${type.name} inquiry`,

      });

      setFeedback(
        'Thank you. Your request has been sent to the organization.'
      );

      setName('');
      setPhone('');
      setEmail('');
      setBudget('');
      setMessage('');
      setPreferredCallback('');
      setVisit('');

    } catch (e: any) {

      setFeedback(
        e.message || 'Could not submit inquiry.'
      );

    } finally {

      setBusy(false);

    }

  };

  // INITIATIVE SPECIFICATIONS

  const specs = [

    ...(type.card_fields || [
      'category',
      'location',
      'price_label',
    ])
      .filter((key: string) => item[key])
      .map((key: string) => ({
        label: labels[key] || key,
        value: item[key],
      })),

    ...extraFields(
      item,
      type,
      'show_on_detail'
    ).map((f: any) => ({

      label: f.label,

      value: format(
        item.custom_fields[f.key]
      ),

      key: f.key,

      image_url:
        item.custom_field_media?.[f.key]?.image_url,

      image_align:
        item.custom_field_media?.[f.key]?.image_align,

      gallery:
        item.custom_field_media?.[f.key]?.gallery,

    })),

  ];

  const sections = (
    type.detail_sections || defaultSections
  ).filter(
    (sec: any) =>
      sec.visible !== false &&
      sectionValue(item, sec.source) !== undefined &&
      sectionValue(item, sec.source) !== null &&
      sectionValue(item, sec.source) !== ''
  );

  return (

    <div className="custom-page-wrap">

      {/* BACK BUTTON */}

      <Link
        className="custom-back"
        to={`/services/${type.slug}`}
      >

        <ArrowLeft size={17} />

        All {type.name}

      </Link>

      {/* DETAIL HEADING */}

      <div className="custom-heading">

        <small>

          {type.name}

          {item.category
            ? ' · ' + item.category
            : ''}

        </small>

        <h1>{item.name}</h1>

        <p>
          {item.short_description ||
            item.description}
        </p>

        <div className="custom-meta">

          {item.location && (

            <span>

              <MapPin size={16} />

              {item.location}

            </span>

          )}

          {item.price_label && (

            <strong>{item.price_label}</strong>

          )}

        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
        >

          <MessageSquare size={17} />

          {item.call_to_action ||
            'Send an Inquiry'}

        </button>

      </div>

      <div
        className={
          'custom-detail-grid ' +
          (
            type.detail_layout === 'wide'
              ? 'wide'
              : ''
          )
        }
      >

        <div>

          {/* MAIN IMAGE */}

          <div className="custom-main-img">

            {cover ? (

              <img
                src={mediaUrl(cover.url)}
                alt={item.name}
              />

            ) : item.image_url ? (

              <img
                src={mediaUrl(item.image_url)}
                alt={item.name}
              />

            ) : (

              <Building2 />

            )}

          </div>

          {/* IMAGE THUMBNAILS */}

          {photos.length > 0 && (

            <div className="custom-thumbs">

              {photos.map((p: any) => (

                <button
                  type="button"
                  key={p.id}
                  className={
                    cover?.id === p.id
                      ? 'selected'
                      : ''
                  }
                  onClick={() => setChosen(p)}
                >

                  <img
                    src={mediaUrl(p.url)}
                    alt={p.title || item.name}
                  />

                </button>

              ))}

            </div>

          )}

          {/* MEDIA GALLERY */}

          <MediaGalleryGrid
            items={item.media || []}
            title="Service gallery — photos & videos"
          />

          {/* INITIATIVE DETAILS */}

          {specs.length > 0 && (

            <section className="custom-content-section">

              <h2>Initiative Details</h2>

              <div className="custom-specifications">

                {specs.map(
                  (spec: any, index: number) => (

                    <div
                      key={spec.key || index}
                      className={
                        spec.image_url
                          ? 'custom-spec-with-image'
                          : ''
                      }
                    >

                      <FieldImageContent
                        imageUrl={spec.image_url}
                        imageAlign={spec.image_align}
                        gallery={spec.gallery}
                        alt={spec.label}
                      >

                        <b>{spec.label}</b>

                        <p>

                          {spec.value}

                          {spec.label ===
                          'Years of experience'
                            ? ' years'
                            : ''}

                        </p>

                      </FieldImageContent>

                    </div>

                  )
                )}

              </div>

            </section>

          )}

          {/* ADDITIONAL INFORMATION */}

          {ownFields(
            item,
            'show_on_detail'
          ).length > 0 && (

            <section className="custom-content-section">

              <h2>Additional Information</h2>

              <div className="custom-specifications custom-user-fields">

                {ownFields(
                  item,
                  'show_on_detail'
                )
                  .filter(
                    (f: any) =>
                      f.type !== 'textarea'
                  )
                  .map((f: any) => (

                    <div key={f.key}>

                      <FieldImageContent
                        imageUrl={f.image_url}
                        imageAlign={f.image_align}
                        gallery={f.gallery}
                        alt={f.label}
                      >

                        <b>{f.label}</b>

                        <p>{format(f.value)}</p>

                      </FieldImageContent>

                    </div>

                  ))}

              </div>

              {ownFields(
                item,
                'show_on_detail'
              )
                .filter(
                  (f: any) =>
                    f.type === 'textarea'
                )
                .map((f: any) => (

                  <div
                    className="custom-long-field"
                    key={f.key}
                  >

                    <FieldImageContent
                      imageUrl={f.image_url}
                      imageAlign={f.image_align}
                      gallery={f.gallery}
                      alt={f.label}
                    >

                      <h3>{f.label}</h3>

                      <p>{format(f.value)}</p>

                    </FieldImageContent>

                  </div>

                ))}

            </section>

          )}

          {/* DYNAMIC CONTENT SECTIONS */}

          {sections.map(
            (sec: any, index: number) => {

              const value = sectionValue(
                item,
                sec.source
              );

              const fieldMedia =
                sec.source.startsWith('custom:')
                  ? item.custom_field_media?.[
                      sec.source.slice(7)
                    ]
                  : undefined;

              return (

                <section
                  className="custom-content-section"
                  key={`${sec.source}-${index}`}
                >

                  <FieldImageContent
                    imageUrl={fieldMedia?.image_url}
                    imageAlign={fieldMedia?.image_align}
                    gallery={fieldMedia?.gallery}
                    alt={sec.title}
                  >

                    <h2>{sec.title}</h2>

                    {sec.style === 'bullets' ? (

                      <ul>

                        {split(value).map(
                          (line: string, i: number) => (

                            <li key={i}>{line}</li>

                          )
                        )}

                      </ul>

                    ) : sec.style ===
                      'specifications' ? (

                      <div className="custom-specifications">

                        {split(value).map(
                          (line: string, i: number) => (

                            <div key={i}>{line}</div>

                          )
                        )}

                      </div>

                    ) : (

                      <p>{format(value)}</p>

                    )}

                  </FieldImageContent>

                </section>

              );

            }
          )}

          {/* INITIATIVE VIDEOS */}

          {videos.length > 0 && (

            <section className="custom-content-section">

              <h2>Initiative Videos</h2>

              <div className="custom-videos">

                {videos.map((video: any) => (

                  <div key={video.id}>

                    <video
                      controls
                      preload="metadata"
                      src={mediaUrl(video.url)}
                    />

                    <p>{video.title}</p>

                  </div>

                ))}

              </div>

            </section>

          )}

          {/* DOCUMENTS */}

          {docs.length > 0 && (

            <section className="custom-content-section">

              <h2>Documents &amp; brochures</h2>

              {docs.map((m: any) => (

                <p key={m.id}>

                  <a
                    href={mediaUrl(m.url)}
                    target="_blank"
                    rel="noreferrer"
                  >

                    {m.title || m.original_name}

                    {' \u2197'}

                  </a>

                </p>

              ))}

            </section>

          )}

        </div>

        {/* INQUIRY SIDEBAR */}

        <aside className="custom-inquiry-aside">

          <h2>

            {type.inquiry_heading ||
              'Interested in this service?'}

          </h2>

          <p>

            Share your requirements with the
            organization to request a callback
            or site visit.

          </p>

          <button
            type="button"
            onClick={() => setOpen(true)}
          >

            Send an inquiry

            <ArrowRight size={17} />

          </button>

        </aside>

      </div>

      {/* INQUIRY MODAL */}

      {open && (

        <div
          className="custom-modal-backdrop"
          onMouseDown={e => {

            if (e.target === e.currentTarget) {
              setOpen(false);
            }

          }}
        >

          <div
            className="custom-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Inquiry for ${item.name}`}
          >

            <button
              className="custom-close"
              type="button"
              aria-label="Close inquiry"
              onClick={() => setOpen(false)}
            >

              &times;

            </button>

            <h2>Inquire about {item.name}</h2>

            <p>

              Only the organization admin receives
              your details. We don't display direct
              contact details publicly.

            </p>

            <form onSubmit={submit}>

              <label>

                Your name *

                <input
                  required
                  maxLength={120}
                  value={name}
                  onChange={e => setName(e.target.value)}
                />

              </label>

              <label>

                Phone number *

                <input
                  required
                  type="tel"
                  maxLength={25}
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />

              </label>

              {visible('email') && (

                <label>

                  Email (optional)

                  <input
                    type="email"
                    maxLength={200}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />

                </label>

              )}

              {visible('budget') && (

                <label>

                  Budget (optional)

                  <input
                    maxLength={120}
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                  />

                </label>

              )}

              {visible('preferred_callback') && (

                <label>

                  Preferred callback time

                  <input
                    maxLength={120}
                    value={preferredCallback}
                    onChange={e =>
                      setPreferredCallback(e.target.value)
                    }
                  />

                </label>

              )}

              {visible('visit_preference') && (

                <label>

                  Site visit preference

                  <input
                    maxLength={120}
                    value={visit}
                    onChange={e => setVisit(e.target.value)}
                  />

                </label>

              )}

              {visible('message') && (

                <label>

                  Describe your requirements

                  <textarea
                    maxLength={3000}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                  />

                </label>

              )}

              <button
                type="submit"
                disabled={busy}
              >

                {busy
                  ? 'Sending...'
                  : 'Submit inquiry'}

              </button>

              {feedback && (

                <p role="status">
                  {feedback}
                </p>

              )}

            </form>

          </div>

        </div>

      )}

    </div>

  );

}
