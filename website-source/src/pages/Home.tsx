
import { useSite } from '../main';
import { SiteContentSections } from '../components/SiteContentSections';

import HeroSection from '../components/HeroSection';
import HomeServicesStrip from '../components/HomeServicesStrip';
import LocationsMarquee from '../components/LocationsMarquee';
import SiteStats from '../components/SiteStats';
import FeaturedPropertiesSection from '../components/FeaturedPropertiesSection';
import BlueprintSection from '../components/BlueprintSection';
import ConstructionWorksSection from '../components/ConstructionWorksSection';
import CivilServicesSection from '../components/CivilServicesSection';
import InteriorDesignSection from '../components/InteriorDesignSection';
import LiftDesignSection from '../components/LiftDesignSection';
import CustomServicesSection from '../components/CustomServicesSection';
import ContactCTA from '../components/ContactCTA';

// Preserve existing exports
export { PropertyCard } from '../components/FeaturedPropertiesSection';
export { Title } from '../components/HomeShowcase';

export function Home() {
  const site = useSite();

  const o: any = site.organization || {};
  const p: any = site.page_content || {};
  const features: Record<string, any> = o.features || {};

  const properties = Array.isArray(site.properties)
    ? site.properties
    : [];

  const constructionWorks = Array.isArray(site.construction_works)
    ? site.construction_works
    : [];

  const interiorDesigns = Array.isArray(site.interior_designs)
    ? site.interior_designs
    : [];

  const liftDesigns = Array.isArray(site.lift_designs)
    ? site.lift_designs
    : [];

  const civilServices = Array.isArray(site.civil_services)
    ? site.civil_services
    : [];

  const customPageTypes = Array.isArray(site.custom_page_types)
    ? site.custom_page_types
    : [];

  const customPageEntries = Array.isArray(site.custom_page_entries)
    ? site.custom_page_entries
    : [];

  const locations = [
    ...(features.properties ? properties : []),
    ...(features.construction_works ? constructionWorks : []),
    ...(features.interior_designs ? interiorDesigns : []),
  ]
    .map((item: any) => item?.location)
    .filter(Boolean);

  return (
    <>
      {/* Professional Leadership Hero */}

      <HeroSection
        eyebrow="PUBLIC SERVICE & LEADERSHIP"
        title={
          p.home_title ||
          o.tagline ||
          'Serving people.\nBuilding tomorrow.'
        }
        subtitle={
          p.home_subtitle ||
          o.about ||
          'Public engagement, community welfare and local development.'
        }
        showContactButton={Boolean(features.contact)}
        reviewRating={o.review_rating}
        reviewCount={o.review_count}
      />

      {/* Admin Configured Home Sections */}

      <SiteContentSections
        sections={p.page_sections?.home || []}
      />

      {/* Locations */}

      <LocationsMarquee locations={locations} />

      {/* Home Services */}

      {features.home_services && (
        <HomeServicesStrip
          services={p.home_services || []}
          images={{
            'Public Grievance Assistance': `${import.meta.env.BASE_URL}images/initiatives/public-grievance.jpg`,
            'Community Welfare': `${import.meta.env.BASE_URL}images/initiatives/community-welfare.jpg`,
            'Community Development & Public Service': `${import.meta.env.BASE_URL}images/initiatives/community-welfare.jpg`,
            'Education & Student Support': `${import.meta.env.BASE_URL}images/initiatives/education.jpg`,
            'Healthcare & Medical Awareness': `${import.meta.env.BASE_URL}images/initiatives/healthcare.jpg`,
            'Healthcare & Medical Camps': `${import.meta.env.BASE_URL}images/initiatives/healthcare.jpg`,
            'Farmer Welfare': `${import.meta.env.BASE_URL}images/initiatives/farmer-welfare.jpg`,
            'Women & Youth Development': `${import.meta.env.BASE_URL}images/initiatives/women-youth.jpg`,
            'Infrastructure & Local Development': `${import.meta.env.BASE_URL}images/initiatives/infrastructure.jpg`,
            'Environmental Initiatives': `${import.meta.env.BASE_URL}images/initiatives/environment.jpg`,
          }}
          autoplay={true}
          intervalMs={5000}
        />
      )}

      {/* Site Statistics */}

      <SiteStats
        properties={
          features.properties ? properties.length : 0
        }
        construction={
          features.construction_works
            ? constructionWorks.length
            : 0
        }
        interiors={
          features.interior_designs
            ? interiorDesigns.length
            : 0
        }
        civilServices={
          features.civil_services
            ? civilServices.length
            : 0
        }
      />

      {/* Featured Properties */}

      {features.properties && (
        <FeaturedPropertiesSection
          properties={properties}
        />
      )}

      {/* Blueprint Section */}

      {(
        features.properties ||
        features.construction_works ||
        features.civil_services ||
        features.interior_designs ||
        features.lift_designs
      ) && (
        <BlueprintSection features={features} />
      )}

      {/* Construction Works */}

      {features.construction_works && (
        <ConstructionWorksSection
          projects={constructionWorks}
        />
      )}

      {/* Civil Services */}

      {features.civil_services && (
        <CivilServicesSection
          services={civilServices}
        />
      )}

      {/* Interior Designs */}

      {features.interior_designs && (
        <InteriorDesignSection
          designs={interiorDesigns}
        />
      )}

      {/* Lift Designs */}

      {features.lift_designs && (
        <LiftDesignSection
          designs={liftDesigns}
        />
      )}

      {/* Custom Services */}

      {features.custom_pages && (
        <CustomServicesSection
          types={customPageTypes}
          entries={customPageEntries}
        />
      )}

      {/* Contact Section */}

      {features.contact && <ContactCTA />}
    </>
  );
}

