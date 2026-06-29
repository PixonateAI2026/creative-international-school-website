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

const galleryPreviewItems = [...galleryItems]
  .filter((item) => item.count > 0)
  .sort((leftItem, rightItem) => {
    const yearDifference =
      Number(rightItem.year.split('-')[0]) - Number(leftItem.year.split('-')[0]);

    if (yearDifference !== 0) {
      return yearDifference;
    }

    return rightItem.count - leftItem.count;
  })
  .slice(0, 3)
  .map((item) => ({
    ...item,
    category: item.year,
  }));

export default function PhotoGalleryPreview() {
  return (
    <section className="section photo-gallery-preview">
      <div className="container">
        <div className="photo-gallery-preview__header">
          <div>
            <p className="eyebrow">Photo Gallery</p>
            <h2>School Events and Activities</h2>
            <p>
              Browse recent albums from celebrations, exhibitions, sports, and classroom
              activities across the school year.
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
