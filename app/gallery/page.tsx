import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description: 'Project, fieldwork, teaching, and professional photographs of Mahesh Raj Bhatt.',
  alternates: { canonical: '/gallery' }
};

const galleryItems = [
  { src: '/images/gallery/gallery1.png', alt: 'Engineering gallery photograph 1', title: 'Field model', category: 'Project' },
  { src: '/images/gallery/gallery2.png', alt: 'Engineering gallery photograph 2', title: 'Structural work', category: 'Project' },
  { src: '/images/gallery/gallery3.png', alt: 'Engineering gallery photograph 3', title: 'Project visit', category: 'Fieldwork' },
  { src: '/images/gallery/gallery4.png', alt: 'Engineering gallery photograph 4', title: 'Engineering study', category: 'Fieldwork' },
  { src: '/images/gallery/5.png', alt: 'Engineering gallery photograph 5', title: 'Site study', category: 'Fieldwork' },
  { src: '/images/gallery/6.png', alt: 'Engineering gallery photograph 6', title: 'Construction context', category: 'Project' },
  { src: '/images/gallery/7.png', alt: 'Engineering gallery photograph 7', title: 'Technical observation', category: 'Professional' },
  { src: '/images/gallery/8.png', alt: 'Engineering gallery photograph 8', title: 'Built environment', category: 'Project' },
  { src: '/images/gallery/9.png', alt: 'Engineering gallery photograph 9', title: 'Field documentation', category: 'Fieldwork' },
  { src: '/images/gallery/10.png', alt: 'Engineering gallery photograph 10', title: 'Research activity', category: 'Research' },
  { src: '/images/gallery/11.png', alt: 'Engineering gallery photograph 11', title: 'Engineering practice', category: 'Professional' },
  { src: '/images/gallery/12.png', alt: 'Engineering gallery photograph 12', title: 'Project environment', category: 'Project' },
  { src: '/images/gallery/13.png', alt: 'Engineering gallery photograph 13', title: 'Academic and professional work', category: 'Professional' },
  { src: '/images/gallery/14.png', alt: 'Engineering gallery photograph 14', title: 'Professional activity', category: 'Professional' }
];

export default function GalleryPage() {
  return (
    <>
      <div className="page-intro container gallery-page-intro">
        <span className="eyebrow">PHOTO GALLERY</span>
        <h1>Engineering in <em>practice.</em></h1>
        <p>Photographs from academic, professional, and fieldwork engagements.</p>
      </div>
      <section className="container gallery-grid" aria-label="Photo gallery">
        {galleryItems.map((item, index) => (
          <figure className="gallery-item" key={item.src}>
            <div className="gallery-image">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
              />
            </div>
            <figcaption>
              <span>0{index + 1} · {item.category}</span>
              <h2>{item.title}</h2>
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}
