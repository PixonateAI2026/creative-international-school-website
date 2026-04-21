import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { galleryItems } from '../../data/gallery.js';

function cleanTitle(title) {
  return title
    .replace('Pamplet', 'Pamphlet')
    .replace('Friut', 'Fruit')
    .replace('MArut Mahostav', 'Amrit Mahotsav')
    .replace('Sholka', 'Shloka')
    .replace('Roll Play', 'Role Play');
}

const galleryPreviewItems = [
  {
    category: 'Co-curricular',
    slug: '2025-26-science-exhibition-25',
  },
  {
    category: 'Events - Culture Programms',
    slug: '2025-26-annual-function-25-photo',
  },
  {
    category: 'Sport - Pickle ball and Turf cricket',
    slug: '2025-26-sport-day-25',
  },
]
  .map((preview) => {
    const album = galleryItems.find((item) => item.slug === preview.slug);
    return album ? { ...album, category: preview.category } : null;
  })
  .filter(Boolean);

export default function PhotoGalleryPreview() {
  return (
    <section className="section photo-gallery-preview">
      <div className="container">
        <div className="photo-gallery-preview__header">
          <div>
            <p className="eyebrow">Photo Gallery</p>
            <h2>Events, Culture Programms, Pickle ball and Turf cricket</h2>
            <p>
              A glimpse of active school life where students explore talents, celebrate culture,
              and build confidence through participation.
            </p>
          </div>
          <Button to="/gallery" variant="outline">
            View Gallery
          </Button>
        </div>
        <div className="photo-gallery-preview__grid">
          {galleryPreviewItems.map((item) => (
            <Link className="photo-gallery-preview__item" to={`/gallery/${item.slug}`} key={item.slug}>
              <img src={item.cover} alt={cleanTitle(item.title)} />
              <figcaption>
                <span>{item.category}</span>
                <strong>{item.count} photos</strong>
              </figcaption>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
