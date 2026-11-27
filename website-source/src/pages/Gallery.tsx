import { useState } from 'react';
import { Images, Camera, Video, Layers, ArrowDown } from 'lucide-react';
import { useSite } from '../main';
import { MediaGalleryGrid } from '../components/MediaGalleryGrid';
import { FieldImageContent } from '../components/FieldImageContent';
import './gallery.css';

type Filter = 'all' | 'image' | 'video';

export function Gallery() {
  const { gallery = {} } = useSite();
  const [filter, setFilter] = useState<Filter>('all');

  const media = Array.isArray(gallery?.items)
    ? gallery.items
    : [];

  const fields = Array.isArray(gallery?.fields)
    ? gallery.fields
    : [];

  const visibleFields = fields.filter(
    (field: any) => field.show !== false
  );

  const photoCount = media.filter(
    (item: any) => item.media_type === 'image'
  ).length;

  const videoCount = media.filter(
    (item: any) => item.media_type === 'video'
  ).length;

  const shown = media.filter(
    (item: any) =>
      filter === 'all' || item.media_type === filter
  );

  return (
    <div className="site-standalone-gallery">

      <header className="site-standalone-gallery-hero">
        <div className="pg-hero-decoration" />

        <div className="pg-hero-inner">

          <div className="pg-tricolour">
            <i />
            <i />
            <i />
          </div>

          <span className="pg-eyebrow">
            <Images size={17} />
            MOMENTS OF PUBLIC SERVICE
          </span>

          <h1>{gallery?.title || 'Our Gallery'}</h1>

          <p>
            {gallery?.description ||
              'A visual journey through public service, leadership, governance and community engagement across Telangana.'}
          </p>

          <div className="pg-stats">

            <div className="pg-stat">
              <Camera size={24} />
              <strong>{photoCount}</strong>
              <span>Photographs</span>
            </div>

            <div className="pg-stat">
              <Video size={24} />
              <strong>{videoCount}</strong>
              <span>Videos</span>
            </div>

            <div className="pg-stat">
              <Layers size={24} />
              <strong>{visibleFields.length}</strong>
              <span>Collections</span>
            </div>

          </div>

          <a
            href="#gallery-media"
            className="pg-scroll-link"
          >
            Explore Gallery
            <ArrowDown size={16} />
          </a>

        </div>
      </header>

      <div className="site-standalone-gallery-content">

        <section
          id="gallery-media"
          className="pg-media-section"
        >

          <div className="pg-section-heading">
            <span className="pg-section-label">
              VISUAL JOURNEY
            </span>

            <h2>Explore Our Moments</h2>

            <p>
              Discover photographs and videos from
              public engagements, official events
              and community activities.
            </p>
          </div>

          <div className="site-standalone-gallery-tools">

            <div
              className="site-standalone-gallery-filters"
              aria-label="Filter gallery media"
            >

              <button
                type="button"
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                <Images size={17} />
                All Media
                <span>{media.length}</span>
              </button>

              <button
                type="button"
                aria-pressed={filter === 'image'}
                onClick={() => setFilter('image')}
              >
                <Camera size={17} />
                Photographs
                <span>{photoCount}</span>
              </button>

              <button
                type="button"
                aria-pressed={filter === 'video'}
                onClick={() => setFilter('video')}
              >
                <Video size={17} />
                Videos
                <span>{videoCount}</span>
              </button>

            </div>

            <div className="pg-result-count">
              Showing {shown.length} items
            </div>

          </div>

          {shown.length > 0 ? (
            <div className="pg-media-grid">
              <MediaGalleryGrid
                items={shown}
                title="Photo and video gallery"
showCaptions={true}              />
            </div>
          ) : (
            <div className="site-standalone-gallery-empty">
              <Images size={42} />

              <h3>
                {media.length
                  ? 'No matching media'
                  : 'Gallery Coming Soon'}
              </h3>

              <p>
                {media.length
                  ? 'Please select another media filter.'
                  : 'Photographs and videos will appear here soon.'}
              </p>
            </div>
          )}

        </section>

        {visibleFields.length > 0 && (

          <section className="pg-collections">

            <div className="pg-section-heading">

              <span className="pg-section-label">
                STORIES THROUGH IMAGES
              </span>

              <h2>Featured Collections</h2>

              <p>
                Explore public service, development
                and community engagement.
              </p>

            </div>

            <div className="pg-collection-list">

              {visibleFields.map(
                (field: any, index: number) => (

                  <section
                    className="site-standalone-gallery-field"
                    key={field.id || index}
                  >

                    <div className="pg-collection-number">
                      COLLECTION{' '}
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <FieldImageContent
                      imageUrl={field.image_url}
                      imageAlign={field.image_align}
                      gallery={field.gallery}
                      alt={field.name}
                    >

                      <h2>{field.name}</h2>

                      {field.type === 'yes_no' ? (
                        <p>
                          {String(field.value).toLowerCase() === 'true'
                            ? 'Yes'
                            : String(field.value).toLowerCase() === 'false'
                              ? 'No'
                              : String(field.value)}
                        </p>
                      ) : Array.isArray(field.value) ? (
                        <ul>
                          {field.value.map(
                            (value: string, j: number) => (
                              <li key={j}>{value}</li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p>{field.value}</p>
                      )}

                    </FieldImageContent>

                  </section>
                )
              )}

            </div>

          </section>

        )}

      </div>

    </div>
  );
}
