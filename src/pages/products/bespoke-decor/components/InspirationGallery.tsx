import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const VISIBLE_COUNT = 6;

const photos = [
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/0ab2dd17c17db8017e65201245c186c8.jpeg',
    alt: 'Birthday party under decorated stretch tent',
    title: 'Milestone Birthday Bash',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/a41909148c586468f35d698a90172168.jpeg',
    alt: 'Garden party under stretch tent',
    title: 'Summer Garden Party',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/066af0ab9b988fec10172a3eb468f5bf.jpeg',
    alt: 'Cocktail party under stretch tent at dusk',
    title: 'Rooftop Cocktail Evening',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/d7233c664dd931f43d770b452ec4254d.jpeg',
    alt: 'Graduation celebration under stretch tent',
    title: 'Graduation Celebration',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/fbbc76e7593b0760ae3d13f42be58aa1.jpeg',
    alt: 'Bespoke floral ceiling installation under stretch tent',
    title: 'Cascading Floral Ceiling',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/e8e858937f4e9e1daf9e492438e1c973.jpeg',
    alt: 'Draped fabric and chandelier bespoke tent decor',
    title: 'Ivory & Gold Drape Setup',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/bf31405632bc2497874d3579510eae1e.png',
    alt: 'Tropical jungle themed bespoke tent decor',
    title: 'Tropical Jungle Theme',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/5af231bb06427a4f9caf34e3a9475ef0.jpeg',
    alt: 'Bohemian macrame bespoke tent decor',
    title: 'Boho Macrame Styling',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/7bb8500608562616185de903520ff95b.jpeg',
    alt: 'Modern minimalist bespoke tent decor',
    title: 'Modern Minimalist Styling',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/48921898fc71b8dc5bc9e9f879dfbcb0.png',
    alt: 'Enchanted forest themed bespoke tent decor',
    title: 'Enchanted Forest Theme',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/dd56725a6b40defe7214ef90dfe2227b.jpeg',
    alt: 'Art deco gatsby themed bespoke tent decor',
    title: 'Art Deco Gatsby Night',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/d6a4ab3eb96cd7888e9a08fbb37d20ad.jpeg',
    alt: 'Rustic barn style bespoke tent decor',
    title: 'Rustic Barn Styling',
  },
  {
    src: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/a8c5e430ad6f9673b88d4310c9b3a5aa.png',
    alt: 'Mediterranean themed bespoke tent decor',
    title: 'Mediterranean Summer Feast',
  },
];

export default function InspirationGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + photos.length) % photos.length : 0
    );
  const nextPhoto = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % photos.length : 0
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
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Our Bespoke Decor Gallery</h2>
          <p className="text-gray-500 text-base">
            A glimpse into the world we create. Click any photo to explore.
          </p>
        </div>

        {/* 3-column grid — 2 rows only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.slice(0, VISIBLE_COUNT).map((photo, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative h-64 rounded-2xl overflow-hidden bg-gray-100 cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end justify-start p-4">
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-transform">
                  {photo.title}
                </span>
              </div>
              <div className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/20 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="ri-zoom-in-line text-base"></i>
              </div>
            </div>
          ))}
        </div>

        {/* See more */}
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
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].alt}
                className="w-full max-h-[75vh] object-cover object-top"
              />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-6 py-4">
                <p className="text-white font-medium text-lg">{photos[lightboxIndex].title}</p>
                <p className="text-white/70 text-sm mt-0.5">{lightboxIndex + 1} / {photos.length}</p>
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
              {photos.map((_, i) => (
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
