import { Link, useParams } from 'react-router-dom';
import PageTransition from '../../components/common/PageTransition.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import { galleryItems } from '../../data/gallery.js';

function cleanTitle(title) {
  return title
    .replace('Pamplet', 'Pamphlet')
    .replace('Friut', 'Fruit')
    .replace('MArut Mahostav', 'Amrit Mahotsav')
    .replace('Sholka', 'Shloka')
    .replace('Roll Play', 'Role Play');
}

const totalPhotos = galleryItems.reduce((total, item) => total + item.count, 0);
const years = [...new Set(galleryItems.map((item) => item.year))];
const gallerySections = [...years]
  .sort((leftYear, rightYear) => {
    const leftStart = Number(leftYear.split('-')[0]);
    const rightStart = Number(rightYear.split('-')[0]);

    return rightStart - leftStart;
  })
  .map((year) => {
    const albums = galleryItems.filter((item) => item.year === year && item.count > 0);
    const photoCount = albums.reduce((total, item) => total + item.count, 0);

    return {
      year,
      albums,
      photoCount,
      cover: albums[0]?.cover,
    };
  })
  .filter((section) => section.albums.length > 0);
const featuredAlbum = galleryItems.reduce(
  (largest, item) => (item.count > largest.count ? item : largest),
  galleryItems[0],
);

export default function Gallery() {
  const { slug } = useParams();
  const activeYearSection = gallerySections.find((section) => section.year === slug);
  const activeGallery = galleryItems.find((item) => item.slug === slug);

  if (slug && !activeGallery && !activeYearSection) {
    return (
      <PageTransition>
        <section className="section gallery-page">
          <div className="container">
            <SectionTitle
              eyebrow="Gallery"
              title="Album not found"
              text="The selected gallery album could not be found."
            />
            <Link className="button button--outline" to="/gallery">
              Back to Gallery
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  if (activeYearSection) {
    const remainder = activeYearSection.albums.length % 3;
    const albumGridClassName = `gallery-album-grid ${
      remainder === 1 ? 'gallery-album-grid--remainder-one' : ''
    } ${remainder === 2 ? 'gallery-album-grid--remainder-two' : ''}`.trim();

    return (
      <PageTransition>
        <section className="page-hero page-hero--gallery">
          <div className="container">
            <p className="eyebrow">Gallery</p>
            <h1>{activeYearSection.year}</h1>
            <p>
              {activeYearSection.albums.length
                ? `${activeYearSection.albums.length} albums and ${activeYearSection.photoCount} photos`
                : 'Albums for this academic year will be added here.'}
            </p>
          </div>
        </section>
        <section className="section gallery-page">
          <div className="container">
            <div className="gallery-detail__actions gallery-detail__actions--top">
              <Link className="button button--outline" to="/gallery">
                Back to Years
              </Link>
            </div>
            {activeYearSection.albums.length ? (
              <div className={albumGridClassName}>
                {activeYearSection.albums.map((item, index) => (
                  <Link
                    className={`gallery-album-card ${
                      index < 2 ? 'gallery-album-card--wide' : ''
                    }`}
                    to={`/gallery/${item.slug}`}
                    key={item.slug}
                  >
                    <img src={item.cover} alt={cleanTitle(item.title)} />
                    <span>{item.year}</span>
                    <div>
                      <h3>{cleanTitle(item.title)}</h3>
                      <p>{item.count} photos</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="gallery-empty-year">
                <h2>No albums uploaded yet</h2>
                <p>Photo folders for {activeYearSection.year} will appear here once added.</p>
              </div>
            )}
          </div>
        </section>
      </PageTransition>
    );
  }

  if (activeGallery) {
    return (
      <PageTransition>
        <section className="page-hero page-hero--gallery">
          <div className="container">
            <p className="eyebrow">{activeGallery.year}</p>
            <h1>{cleanTitle(activeGallery.title)}</h1>
            <p>{activeGallery.count} photos from this school activity.</p>
          </div>
        </section>
        <section className="section gallery-page">
          <div className="container">
            <div className="gallery-detail__intro">
              <img src={activeGallery.cover} alt={cleanTitle(activeGallery.title)} />
              <div>
                <span>{activeGallery.year}</span>
                <h2>{cleanTitle(activeGallery.title)}</h2>
                <p>
                  Explore moments from this activity in a clean photo wall designed for easy
                  browsing.
                </p>
                <div className="gallery-detail__actions">
                  <Link className="button button--outline" to="/gallery">
                    Back to Gallery
                  </Link>
                  <strong>{activeGallery.count} Photos</strong>
                </div>
              </div>
            </div>
            <div className="gallery-photo-grid">
              {activeGallery.images.map((image, index) => (
                <figure className="gallery-photo" key={image}>
                  <img src={image} alt={`${cleanTitle(activeGallery.title)} ${index + 1}`} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="page-hero page-hero--gallery">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1>School Photo Gallery</h1>
          <p>Browse albums from sports, cultural programs, celebrations, exhibitions, and classroom activities.</p>
        </div>
      </section>
      <section className="section gallery-page">
        <div className="container">
          <div className="gallery-overview">
            <Link className="gallery-featured" to={`/gallery/${featuredAlbum.slug}`}>
              <img src={featuredAlbum.cover} alt={cleanTitle(featuredAlbum.title)} />
              <div>
                <span>Featured Album</span>
                <h2>{cleanTitle(featuredAlbum.title)}</h2>
                <p>{featuredAlbum.count} photos</p>
              </div>
            </Link>
            <div className="gallery-overview__stats">
              <div>
                <strong>{galleryItems.length}</strong>
                <span>Albums</span>
              </div>
              <div>
                <strong>{totalPhotos}</strong>
                <span>Photos</span>
              </div>
              <div>
                <strong>{years.length}</strong>
                <span>Sessions</span>
              </div>
            </div>
          </div>
          <SectionTitle
            eyebrow="Gallery"
            title="Choose Academic Year"
            text="Select a year to view all photo folders from that session."
          />
          <div className="gallery-year-grid">
            {gallerySections.map((section) => (
              <Link className="gallery-year-card" to={`/gallery/${section.year}`} key={section.year}>
                {section.cover ? <img src={section.cover} alt={`${section.year} gallery`} /> : null}
                <div>
                  <h2>{section.year}</h2>
                  <p>
                    {section.albums.length
                      ? `${section.albums.length} albums | ${section.photoCount} photos`
                      : 'No albums yet'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
