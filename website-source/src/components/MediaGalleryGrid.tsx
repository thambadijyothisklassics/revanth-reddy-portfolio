import { mediaUrl } from '../api';
import { ArrowUpRight, Camera, Video } from 'lucide-react';
import './media-gallery-grid.css';

export type PublicGalleryItem = {
  id?: string;
  url: string;
  media_type: string;
  title?: string;
  original_name?: string;
  published?: boolean;
};

export function MediaGalleryGrid({
  items = [],
  title = 'Photo & video gallery',
  showCaptions = true,
}: {
  items?: PublicGalleryItem[];
  title?: string;
  showCaptions?: boolean;
}) {
  const visible = items.filter(
    item =>
      item?.url &&
      item.published !== false &&
      (
        item.media_type === 'image' ||
        item.media_type === 'video'
      )
  );

  if (!visible.length) return null;

  const photoCount = visible.filter(
    x => x.media_type === 'image'
  ).length;

  const videoCount = visible.filter(
    x => x.media_type === 'video'
  ).length;

  return (
    <section
      className="listing-gallery-section"
      aria-label={title}
    >
      <div className="listing-gallery-heading">
        <span>MEDIA GALLERY</span>
        <h2>{title}</h2>

        <p>
          {photoCount} photos
          {videoCount > 0 && ` · ${videoCount} videos`}
        </p>
      </div>

      <div className="listing-gallery-grid">

        {visible.map((item, index) => {
          const isVideo = item.media_type === 'video';

          const caption = (
            item.title ||
            item.original_name ||
            (isVideo
              ? `Gallery Video ${index + 1}`
              : `Gallery Photograph ${index + 1}`)
          )
            .replace(/\.[a-z0-9]+$/i, '')
            .replace(/[_-]+/g, ' ')
            .trim();

          return (
            <figure
              key={item.id || `${item.url}-${index}`}
              className="listing-gallery-tile"
            >

              <div className="professional-gallery-image">

                {isVideo ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    src={mediaUrl(item.url)}
                  />
                ) : (
                  <a
                    href={mediaUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${caption}`}
                  >
                    <img
                      src={mediaUrl(item.url)}
                      alt={caption}
                      loading="lazy"
                    />

                    <div className="professional-gallery-overlay">
                      <ArrowUpRight size={25} />
                    </div>
                  </a>
                )}

                <div className="professional-gallery-badge">
                  {isVideo
                    ? <Video size={14} />
                    : <Camera size={14} />}
                  {isVideo ? 'Video' : 'Photograph'}
                </div>

              </div>

              {showCaptions && (
                <figcaption className="professional-gallery-caption">

                  <span className="professional-gallery-label">
                    {isVideo ? 'VIDEO GALLERY' : 'PHOTO GALLERY'}
                  </span>

                  <h3>{caption}</h3>

                  <div className="professional-gallery-divider" />

                  <a
                    className="professional-gallery-link"
                    href={mediaUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {isVideo ? 'View Video' : 'View Photograph'}
                    <ArrowUpRight size={16} />
                  </a>

                </figcaption>
              )}

            </figure>
          );
        })}

      </div>
    </section>
  );
}