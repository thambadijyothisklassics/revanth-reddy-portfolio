import { MapPin } from 'lucide-react';

import { mediaUrl } from '../api';

import {
  ShowcaseCard,
  ShowcaseSection,
} from './HomeShowcase';

type Props = {
  types?: any[];
  entries?: any[];
};

const initiatives = [
  {
    id: 'public-grievance',
    name: 'Public Grievance Assistance',
    category: 'Public Governance',
    image: 'public-grievance.jpg',
    description:
      'Promoting accessible governance, citizen engagement and public grievance assistance.',
  },
  {
    id: 'community-welfare',
    name: 'Community Welfare',
    category: 'Social Welfare',
    image: 'community-welfare.jpg',
    description:
      'Supporting inclusive community development and access to essential public services.',
  },
  {
    id: 'education',
    name: 'Education & Student Support',
    category: 'Education',
    image: 'education.jpg',
    description:
      'Encouraging quality education, skill development and opportunities for students.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Medical Awareness',
    category: 'Healthcare',
    image: 'healthcare.jpg',
    description:
      'Promoting preventive healthcare, medical awareness and accessible health services.',
  },
  {
    id: 'farmer-welfare',
    name: 'Farmer Welfare',
    category: 'Agriculture',
    image: 'farmer-welfare.jpg',
    description:
      'Supporting agricultural development, sustainable farming and farmer welfare.',
  },
  {
    id: 'women-youth',
    name: 'Women & Youth Development',
    category: 'Empowerment',
    image: 'women-youth.jpg',
    description:
      'Encouraging skill development, entrepreneurship and economic opportunities.',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure & Local Development',
    category: 'Development',
    image: 'infrastructure.jpg',
    description:
      'Promoting improved connectivity, civic amenities and sustainable infrastructure.',
  },
  {
    id: 'environment',
    name: 'Environmental Initiatives',
    category: 'Environment',
    image: 'environment.jpg',
    description:
      'Encouraging green spaces, environmental conservation and sustainable development.',
  },
];

export default function CustomServicesSection({
  types = [],
  entries = [],
}: Props) {
  const pageTypes = Array.isArray(types)
    ? types
    : [];

  const pageEntries = Array.isArray(entries)
    ? entries
    : [];

  return (
    <>
      {pageTypes.map((type) => {
        const pageUrl = `/services/${type.slug}`;

        const isPublicService =
          /party.services|public.services/i.test(
            `${type.name || ''} ${type.slug || ''}`
          );

        const publishedEntries = pageEntries.filter(
          (item) =>
            String(item.page_type_id) ===
              String(type.id) &&
            item.published !== false
        );

        const featuredEntries =
          publishedEntries.filter(
            (item) => item.featured
          );

        const displayedEntries = (
          featuredEntries.length
            ? featuredEntries
            : publishedEntries
        ).slice(0, 8);

        const useLocalInitiatives =
          isPublicService &&
          displayedEntries.length === 0;

        return (
          <ShowcaseSection
            key={type.id}
            id={`home-custom-${type.slug}`}
            eyebrow={
              isPublicService
                ? 'PUBLIC SERVICE & LEADERSHIP'
                : 'OUR INITIATIVES'
            }
            title={
              isPublicService
                ? 'Serving People, Building Telangana'
                : type.hero_title || type.name
            }
            tone="soft"
            to={pageUrl}
            actionLabel={
              isPublicService
                ? 'Explore All Initiatives'
                : `Explore ${type.name}`
            }
            empty={
              !displayedEntries.length &&
              !useLocalInitiatives
            }
            emptyText="Explore community welfare, citizen engagement and sustainable development initiatives."
          >
            {/* Admin Managed Initiatives */}

            {displayedEntries.map((item) => {
              const localImage = initiatives.find(
                (initiative) =>
                  initiative.name.toLowerCase() ===
                  String(
                    item.name || ''
                  ).toLowerCase()
              );

              const image = item.image_url
                ? mediaUrl(item.image_url)
                : localImage
                  ? `${import.meta.env.BASE_URL}images/initiatives/${localImage.image}`
                  : undefined;

              return (
                <ShowcaseCard
                  key={item.id}
                  to={`${pageUrl}/${item.slug}`}
                  title={
                    item.name || 'Public Initiative'
                  }
                  image={image}
                  badge={
                    item.category || 'Public Service'
                  }
                  category={[
                    item.category || 'Public Service',
                    item.location,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                  price={
                    isPublicService
                      ? 'Public Initiative'
                      : item.price_label || ''
                  }
                  description={
                    item.short_description ||
                    item.description
                  }
                  meta={
                    item.location
                      ? [
                          {
                            label: item.location,
                            icon: (
                              <MapPin aria-hidden="true" />
                            ),
                          },
                        ]
                      : []
                  }
                  action="Explore Initiative"
                />
              );
            })}

            {/* Local Initiatives Fallback */}

            {useLocalInitiatives &&
              initiatives.map((item) => (
                <ShowcaseCard
                  key={item.id}
                  to={pageUrl}
                  title={item.name}
                  image={`${import.meta.env.BASE_URL}images/initiatives/${item.image}`}
                  badge={item.category}
                  category={item.category}
                  price="Public Initiative"
                  description={item.description}
                  meta={[
                    {
                      label: 'Telangana, India',
                      icon: (
                        <MapPin aria-hidden="true" />
                      ),
                    },
                  ]}
                  action="Explore Initiative"
                />
              ))}
          </ShowcaseSection>
        );
      })}
    </>
  );
}