const photos = [
  {
    src: 'https://readdy.ai/api/search-image?query=custom%20white%20stretch%20tent%20outdoor%20event%20installation%20professional%20photography%20elegant%20wedding%20garden%20party%20warm%20lighting%20beautiful%20venue%20lush%20greenery%20surroundings&width=600&height=450&seq=2301&orientation=landscape',
    alt: 'Custom tent installation at garden wedding',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=large%20custom%20stretch%20tent%20corporate%20event%20outdoor%20venue%20professional%20photography%20modern%20minimalist%20teal%20white%20clean%20architectural%20structure%20daytime&width=600&height=450&seq=2302&orientation=landscape',
    alt: 'Corporate event custom tent',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=outdoor%20restaurant%20terrace%20custom%20stretch%20tent%20canopy%20hospitality%20al%20fresco%20dining%20warm%20amber%20evening%20lighting%20elegant%20guests%20professional%20photography&width=600&height=450&seq=2303&orientation=landscape',
    alt: 'Restaurant custom tent terrace',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=custom%20hexagonal%20stretch%20tent%20outdoor%20festival%20event%20colorful%20branded%20canopy%20unique%20shape%20aerial%20view%20crowd%20gathering%20professional%20photography%20vibrant&width=600&height=450&seq=2304&orientation=landscape',
    alt: 'Festival hexagonal custom tent',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=bespoke%20stretch%20tent%20private%20luxury%20event%20night%20photography%20dramatic%20lighting%20white%20canopy%20glowing%20romantic%20atmosphere%20outdoor%20evening%20setting%20professional&width=600&height=450&seq=2305&orientation=landscape',
    alt: 'Luxury private event tent at night',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=multi-pole%20custom%20stretch%20tent%20large%20outdoor%20venue%20event%20setup%20beautiful%20unique%20canopy%20structure%20wide%20angle%20view%20green%20lawn%20blue%20sky%20professional%20photography&width=600&height=450&seq=2306&orientation=landscape',
    alt: 'Multi-pole custom stretch tent',
  },
];

export default function PhotoGallery() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Recent Projects</h2>
          <p className="text-gray-500 text-base">
            A glimpse of what we&apos;ve built for clients across the country
          </p>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-72 h-52 rounded-2xl overflow-hidden bg-gray-100 group cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
