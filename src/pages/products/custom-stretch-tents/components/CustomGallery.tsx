import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { galleryImages } from '@/mocks/galleryData';

const VISIBLE_COUNT = 6;

// Pick a curated cross-category selection that best represents custom tents
const FEATURED_IDS = [1, 5, 9, 12, 14, 16, 7, 11, 4, 8, 15, 19];
const customPhotos = FEATURED_IDS.map((id) =>
  galleryImages.find((img) => img.id === id)
).filter(Boolean) as typeof galleryImages;

export default function CustomGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + customPhotos.length) % customPhotos.length : 0
    );
  const nextPhoto = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % customPhotos.length : 0
    );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex]);

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Custom Tent Gallery</h2>
          <p className="text-gray-500 text-base">
            Every project is unique. Explore a selection of our bespoke custom installations.
          </p>
        </div>

        {/* 3-column grid — 2 rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {customPhotos.slice(0, VISIBLE_COUNT).map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="group relative h-64 rounded-2xl overflow-hidden bg-gray-100 cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/20 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="ri-zoom-in-line text-base"></i>
              </div>
            </div>
          ))}
        </div>

        {/* See full gallery */}
        <div className="flex justify-center mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-gray-300 text-gray-700 text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors duration-200 whitespace-nowrap cursor-pointer"
          >
            See the full gallery
            <i className="ri-arrow-right-line text-base"></i>
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 w-10 h-10 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <i className="ri-close-line text-xl"></i>
            </button>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={customPhotos[lightboxIndex].src}
                alt={customPhotos[lightboxIndex].alt}
                className="w-full max-h-[75vh] object-cover object-top"
              />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-6 py-4">
                <p className="text-white font-medium text-lg">{customPhotos[lightboxIndex].title}</p>
                <p className="text-white/70 text-sm mt-0.5">{lightboxIndex + 1} / {customPhotos.length}</p>
              </div>

              {/* Prev */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/80 hover:bg-white text-gray-800 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ri-arrow-left-line text-lg"></i>
              </button>

              {/* Next */}
              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/80 hover:bg-white text-gray-800 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ri-arrow-right-line text-lg"></i>
              </button>
            </div>

            {/* Counter dots */}
            <div className="flex justify-center gap-1.5 mt-4 flex-wrap">
              {customPhotos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === lightboxIndex ? 'bg-teal-400 w-6' : 'bg-white/40 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
