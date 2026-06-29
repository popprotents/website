import { GalleryImage, GalleryCategory, featuredImages } from '../../../mocks/galleryData';

interface GalleryGridProps {
  images: GalleryImage[];
  activeCategory: GalleryCategory;
  onImageClick: (index: number) => void;
}

export default function GalleryGrid({ images, activeCategory, onImageClick }: GalleryGridProps) {
  const featured = featuredImages[activeCategory];

  if (!featured || images.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-stone-100 mb-5">
          <i className="ri-image-line text-2xl text-stone-400"></i>
        </div>
        <h3 className="text-lg font-semibold text-stone-700 mb-2">No images yet</h3>
        <p className="text-stone-400 text-sm max-w-xs">
          Photos for this category are coming soon. Check back later!
        </p>
      </div>
    );
  }

  const gridImages = images.filter((img) => img.id !== featured.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Featured image */}
      <div
        className="w-full h-[480px] rounded-xl overflow-hidden mb-4 cursor-pointer group relative"
        onClick={() => onImageClick(0)}
      >
        <img
          src={featured.src}
          alt={featured.alt}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>

        <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/20 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <i className="ri-zoom-in-line text-lg"></i>
        </div>
      </div>

      {/* 3-column grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gridImages.map((img, idx) => (
          <div
            key={img.id}
            className="relative h-64 rounded-xl overflow-hidden cursor-pointer group"
            onClick={() => onImageClick(idx + 1)}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300"></div>

            <div className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/20 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <i className="ri-zoom-in-line text-base"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
