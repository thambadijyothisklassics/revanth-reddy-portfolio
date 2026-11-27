import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ORG_ID, publicData } from './api';
import './styles.css';

import { PublicLayout } from './components/PublicLayout';

import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { CivilWorks } from './pages/CivilWorks';
import { CivilWorkDetail } from './pages/CivilWorkDetail';
import { ConstructionWorks } from './pages/ConstructionWorks';
import { ConstructionWorkDetail } from './pages/ConstructionWorkDetail';
import { InteriorDesigns } from './pages/InteriorDesigns';
import { InteriorDesignDetail } from './pages/InteriorDesignDetail';
import { LiftDesigns } from './pages/LiftDesigns';
import { LiftDesignDetail } from './pages/LiftDesignDetail';
import { CustomPages, CustomPageDetail } from './pages/CustomPages';
import { About } from './pages/About';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { CustomContentPage } from './pages/CustomContentPage';
import { FoundationSite } from './pages/FoundationSite';

import { FoundationAdmin } from './admin/FoundationAdmin';
import { Login } from './admin/Login';
import { AdminLayout } from './admin/AdminLayout';
import { SuperAdmin } from './admin/SuperAdmin';
import { OrgDashboard } from './admin/OrgDashboard';
import { ManageItems } from './admin/ManageItems';
import { PropertyMedia } from './admin/PropertyMedia';
import { ManageContent } from './admin/ManageContent';
import { GalleryAdmin } from './admin/GalleryAdmin';
import { Inquiries } from './admin/Inquiries';
import { CustomPagesAdmin } from './admin/CustomPagesAdmin';
import { CustomPageMedia } from './admin/CustomPageMedia';

// SITE CONTEXT

export const SiteContext = createContext<any>(null);

export const useSite = () => useContext(SiteContext);

// PUBLIC WEBSITE

function Site() {
  const [data, setData] = useState<any>();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!ORG_ID) {
      setError('VITE_ORGANIZATION_ID is not configured');
      return;
    }

    publicData()
      .then(setData)
      .catch((reason) => {
        setError(
          reason?.message || 'Unable to load website'
        );
      });
  }, []);

  if (error) {
    return (
      <div className="state">
        <h1>Website unavailable</h1>
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="state">
        Loading website...
      </div>
    );
  }

  const features = data.organization.features || {};
  const visibility = data.page_content?.page_visibility || {};

  return (
    <SiteContext.Provider value={data}>
      <Routes>
        <Route element={<PublicLayout />}>

          {/* Homepage */}

          <Route
            index
            element={
              visibility.home !== false ? (
                <Home />
              ) : (
                <div className="state">
                  <h1>Home page is inactive</h1>
                  <p>
                    This page has been disabled by the organization.
                  </p>
                </div>
              )
            }
          />

          {/* Foundation */}

          {features.foundation && (
            <Route
              path="foundation/*"
              element={<FoundationSite />}
            />
          )}

          {/* Properties */}

          {features.properties && (
            <>
              <Route
                path="properties"
                element={<Properties />}
              />
              <Route
                path="properties/:propertyId"
                element={<PropertyDetail />}
              />
            </>
          )}

          {/* Civil Works */}

          {features.civil_services && (
            <>
              <Route
                path="civil-works"
                element={<CivilWorks />}
              />
              <Route
                path="civil-works/:serviceId"
                element={<CivilWorkDetail />}
              />
            </>
          )}

          {/* Construction Works */}

          {features.construction_works && (
            <>
              <Route
                path="construction-works"
                element={<ConstructionWorks />}
              />
              <Route
                path="construction-works/:workId"
                element={<ConstructionWorkDetail />}
              />
            </>
          )}

          {/* Lift Designs */}

          {features.lift_designs && (
            <>
              <Route
                path="lift-designs"
                element={<LiftDesigns />}
              />
              <Route
                path="lift-designs/:liftId"
                element={<LiftDesignDetail />}
              />
            </>
          )}

          {/* Interior Designs */}

          {features.interior_designs && (
            <>
              <Route
                path="interior-designs"
                element={<InteriorDesigns />}
              />
              <Route
                path="interior-designs/:designId"
                element={<InteriorDesignDetail />}
              />
            </>
          )}

          {/* Public Services */}

          {features.custom_pages && (
            <>
              <Route
                path="services/:typeSlug"
                element={<CustomPages />}
              />
              <Route
                path="services/:typeSlug/:itemSlug"
                element={<CustomPageDetail />}
              />
            </>
          )}

          {/* Custom Content Pages */}

          {features.custom_content_pages && (
            <Route
              path="pages/:slug"
              element={<CustomContentPage />}
            />
          )}

          {/* Gallery */}

          {features.gallery &&
            visibility.gallery !== false && (
              <Route
                path="gallery"
                element={<Gallery />}
              />
            )}

          {/* About */}

          {features.about &&
            visibility.about !== false && (
              <Route
                path="about"
                element={<About />}
              />
            )}

          {/* Contact */}

          {features.contact &&
            visibility.contact !== false && (
              <Route
                path="contact"
                element={<Contact />}
              />
            )}

          {/* Page Not Available */}

          <Route
            path="*"
            element={
              <div className="state">
                <h1>Page unavailable</h1>
                <p>
                  This page is not enabled for this organization.
                </p>
              </div>
            }
          />

        </Route>
      </Routes>
    </SiteContext.Provider>
  );
}

// APPLICATION ROUTES

function App() {
  return (
    <Routes>

      {/* Admin Login */}

      <Route
        path="/login"
        element={<Login />}
      />

      {/* Admin Dashboard */}

      <Route
        path="/control"
        element={<AdminLayout />}
      >

        <Route
          index
          element={<OrgDashboard />}
        />

        <Route
          path="super"
          element={<SuperAdmin />}
        />

        {/* Property Management */}

        <Route
          path="properties"
          element={<ManageItems kind="properties" />}
        />

        <Route
          path="properties/:propertyId/media"
          element={<PropertyMedia />}
        />

        {/* Civil Services Management */}

        <Route
          path="civil-services"
          element={<ManageItems kind="civil_services" />}
        />

        <Route
          path="civil-services/:serviceId/media"
          element={<PropertyMedia kind="civil" />}
        />

        {/* Construction Management */}

        <Route
          path="construction-works"
          element={<ManageItems kind="construction_works" />}
        />

        <Route
          path="construction-works/:workId/media"
          element={<PropertyMedia kind="construction" />}
        />

        {/* Interior Design Management */}

        <Route
          path="interior-designs"
          element={<ManageItems kind="interior_designs" />}
        />

        <Route
          path="interior-designs/:designId/media"
          element={<PropertyMedia kind="interior" />}
        />

        {/* Lift Design Management */}

        <Route
          path="lift-designs"
          element={<ManageItems kind="lift_designs" />}
        />

        <Route
          path="lift-designs/:liftId/media"
          element={<PropertyMedia kind="lift" />}
        />

        {/* Custom Pages Management */}

        <Route
          path="custom-pages"
          element={<CustomPagesAdmin />}
        />

        <Route
          path="services/:typeSlug"
          element={<CustomPagesAdmin />}
        />

        <Route
          path="custom-pages/:entryId/media"
          element={<CustomPageMedia />}
        />

        {/* Foundation Management */}

        <Route
          path="foundation"
          element={<FoundationAdmin />}
        />

        {/* Gallery Management */}

        <Route
          path="gallery"
          element={<GalleryAdmin />}
        />

        {/* Content Management */}

        <Route
          path="content"
          element={<ManageContent />}
        />

        {/* Inquiries Management */}

        <Route
          path="inquiries"
          element={<Inquiries />}
        />

      </Route>

      {/* Public Website */}

      <Route
        path="*"
        element={<Site />}
      />

    </Routes>
  );
}

// RENDER APPLICATION

createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
