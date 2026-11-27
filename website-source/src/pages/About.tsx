import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Landmark,
  Users,
  GraduationCap,
  HeartPulse,
  Building2,
  Sprout,
  Leaf,
  CalendarDays,
  Image as ImageIcon,
  Mail,
  BookOpen,
} from 'lucide-react';

import './about.css';

const portrait =
  `${import.meta.env.BASE_URL}images/revanth-reddy.png`;

const milestones = [
  {
    year: '2006',
    title: 'Entry into Electoral Politics',
    description:
      'Began his electoral political journey through local representation.',
  },
  {
    year: '2009',
    title: 'Legislative Assembly',
    description:
      'Elected as a Member of the Legislative Assembly from Kodangal.',
  },
  {
    year: '2014',
    title: 'Legislative Representation',
    description:
      'Re-elected from the Kodangal Assembly constituency.',
  },
  {
    year: '2019',
    title: 'Member of Parliament',
    description:
      'Elected to the Lok Sabha from Malkajgiri.',
  },
  {
    year: '2021',
    title: 'Political Leadership',
    description:
      'Appointed President of the Telangana Pradesh Congress Committee.',
  },
  {
    year: '2023',
    title: 'Chief Minister of Telangana',
    description:
      'Sworn in as Chief Minister on 7 December 2023.',
  },
];

const services = [
  {
    icon: GraduationCap,
    title: 'Education & Youth Development',
    description:
      'Educational opportunities, skill development and youth engagement.',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare & Public Well-being',
    description:
      'Public health, healthcare accessibility and medical infrastructure.',
  },
  {
    icon: Building2,
    title: 'Infrastructure Development',
    description:
      'Urban development, regional connectivity and public infrastructure.',
  },
  {
    icon: Sprout,
    title: 'Agriculture & Farmer Welfare',
    description:
      'Agricultural development, farming communities and rural livelihoods.',
  },
  {
    icon: Users,
    title: 'Community Welfare',
    description:
      'Community engagement, social welfare and inclusive development.',
  },
  {
    icon: Leaf,
    title: 'Environmental Sustainability',
    description:
      'Environmental protection, natural resources and sustainable development.',
  },
];

const profile = [
  {
    icon: Users,
    label: 'Full Name',
    value: 'Anumula Revanth Reddy',
  },
  {
    icon: CalendarDays,
    label: 'Date of Birth',
    value: '8 November 1969',
  },
  {
    icon: MapPin,
    label: 'Region',
    value: 'Telangana, India',
  },
  {
    icon: Landmark,
    label: 'Political Affiliation',
    value: 'Indian National Congress',
  },
];

export function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="rr-about">

      {/* HERO SECTION */}

      <section className="rr-about-hero">

        <div className="rr-about-hero-inner">

          <span className="rr-about-eyebrow">
            LEADERSHIP • GOVERNANCE • PUBLIC SERVICE
          </span>

          <h1>
            About Revanth Reddy
          </h1>

          <div className="rr-tricolour">
            <span />
            <span />
            <span />
          </div>

          <p>
            Explore the personal background,
            political journey, legislative experience
            and public responsibilities of Anumula
            Revanth Reddy in Telangana.
          </p>

        </div>

      </section>

      {/* BIOGRAPHY SECTION */}

      <section
        className="rr-about-container rr-biography"
        id="biography"
      >

        <div className="rr-portrait-wrapper">

          <div className="rr-portrait">

            {!imageError ? (
              <img
                src={portrait}
                alt="Anumula Revanth Reddy"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="rr-image-fallback">
                <Users size={65} />
                <span>Profile photograph</span>
              </div>
            )}

          </div>

          <div className="rr-portrait-caption">

            <h3>A. Revanth Reddy</h3>

            <p>
              <MapPin size={16} />
              Telangana, India
            </p>

          </div>

        </div>

        <div className="rr-biography-content">

          <span className="rr-section-label">
            MEET THE LEADER
          </span>

          <h2>
            Anumula
            <br />
            <span>Revanth Reddy</span>
          </h2>

          <h3>
            Political Leadership & Public Life
          </h3>

          <div className="rr-orange-line" />

          <p>
            Anumula Revanth Reddy is an Indian
            politician associated with the Indian
            National Congress. His political journey
            encompasses local representation,
            legislative affairs, parliamentary
            experience and state administration.
          </p>

          <p>
            He represented the Kodangal constituency
            in the Legislative Assembly and was
            elected to the Lok Sabha from
            Malkajgiri in 2019.
          </p>

          <p>
            In 2021, he was appointed President
            of the Telangana Pradesh Congress
            Committee. On 7 December 2023,
            he was sworn in as Chief Minister
            of Telangana.
          </p>

          <a
            href="#political-journey"
            className="rr-primary-button"
          >
            Explore Political Journey
            <ArrowRight size={18} />
          </a>

        </div>

      </section>

      {/* PERSONAL PROFILE */}

      <section className="rr-profile-section">

        <div className="rr-about-container">

          <div className="rr-section-heading">

            <span className="rr-section-label">
              PERSONAL INFORMATION
            </span>

            <h2>Personal Profile</h2>

            <div className="rr-tricolour">
              <span />
              <span />
              <span />
            </div>

          </div>

          <div className="rr-profile-grid">

            {profile.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="rr-profile-card"
                  key={item.label}
                >

                  <div className="rr-profile-icon">
                    <Icon size={26} />
                  </div>

                  <span>{item.label}</span>

                  <h3>{item.value}</h3>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* POLITICAL JOURNEY */}

      <section
        className="rr-about-container rr-journey-section"
        id="political-journey"
      >

        <div className="rr-section-heading">

          <span className="rr-section-label">
            IMPORTANT MILESTONES
          </span>

          <h2>Political Journey</h2>

          <div className="rr-tricolour">
            <span />
            <span />
            <span />
          </div>

          <p>
            Explore important milestones in political
            representation and public administration.
          </p>

        </div>

        <div className="rr-timeline">

          {milestones.map((item) => (

            <article
              className="rr-timeline-item"
              key={item.year}
            >

              <div className="rr-timeline-year">
                {item.year}
              </div>

              <div className="rr-timeline-dot" />

              <div className="rr-timeline-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* GOVERNANCE AND PUBLIC SERVICE */}

      <section className="rr-services-section">

        <div className="rr-about-container">

          <div className="rr-section-heading">

            <span className="rr-section-label">
              DEVELOPMENT & GOVERNANCE
            </span>

            <h2>Public Service & Development</h2>

            <div className="rr-tricolour">
              <span />
              <span />
              <span />
            </div>

            <p>
              Key areas of public policy,
              community welfare and development.
            </p>

          </div>

          <div className="rr-services-grid">

            {services.map((item) => {
              const Icon = item.icon;

              return (

                <article
                  className="rr-service-card"
                  key={item.title}
                >

                  <div className="rr-service-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="rr-service-line" />

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* EXPLORE MORE */}

      <section className="rr-about-container">

        <div className="rr-section-heading">

          <span className="rr-section-label">
            DISCOVER MORE
          </span>

          <h2>Explore Public Life</h2>

          <div className="rr-tricolour">
            <span />
            <span />
            <span />
          </div>

        </div>

        <div className="rr-explore-grid">

          <Link
            to="/services/advocate-page"
            className="rr-explore-card"
          >

            <BookOpen size={30} />

            <h3>Public Services</h3>

            <p>
              Explore public initiatives
              and community development.
            </p>

            <span>
              Explore Services
              <ArrowUpRight size={17} />
            </span>

          </Link>

          <Link
            to="/gallery"
            className="rr-explore-card"
          >

            <ImageIcon size={30} />

            <h3>Photo & Video Gallery</h3>

            <p>
              Discover photographs and moments
              from public life.
            </p>

            <span>
              View Gallery
              <ArrowUpRight size={17} />
            </span>

          </Link>

          <Link
            to="/contact"
            className="rr-explore-card"
          >

            <Mail size={30} />

            <h3>Contact Information</h3>

            <p>
              Find available contact details
              and enquiry information.
            </p>

            <span>
              Get in Touch
              <ArrowUpRight size={17} />
            </span>

          </Link>

        </div>

      </section>

      {/* BOTTOM SECTION */}

      <section className="rr-bottom-section">

        <div className="rr-bottom-inner">

          <div>

            <span>
              PUBLIC LIFE & COMMUNITY
            </span>

            <h2>
              Explore Public Service Initiatives
            </h2>

            <p>
              Discover information about public
              activities, community engagement
              and development in Telangana.
            </p>

          </div>

          <Link
            to="/services/advocate-page"
            className="rr-primary-button"
          >
            Explore Public Services
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default About;