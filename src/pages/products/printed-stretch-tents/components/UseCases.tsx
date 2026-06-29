const useCases = [
  {
    icon: 'ri-megaphone-line',
    title: 'Brand Activations',
    desc: 'Dominate any activation space with your logo and brand colours on a massive, eye-catching canopy.',
    image: 'https://readdy.ai/api/search-image?query=outdoor%20brand%20activation%20colourful%20printed%20stretch%20tent%20large%20logo%20display%20corporate%20event%20marketing%20setup%20crowd%20professional%20photography%20daytime%20vibrant&width=600&height=400&seq=3301&orientation=landscape',
  },
  {
    icon: 'ri-rocket-line',
    title: 'Product Launches',
    desc: 'Create a branded environment that amplifies your launch and leaves a lasting impression on every attendee.',
    image: 'https://readdy.ai/api/search-image?query=product%20launch%20event%20outdoor%20branded%20printed%20tent%20canopy%20bold%20graphics%20corporate%20modern%20professional%20photography%20dramatic%20setup%20night%20lighting&width=600&height=400&seq=3302&orientation=landscape',
  },
  {
    icon: 'ri-trophy-line',
    title: 'Sponsored Events',
    desc: 'Maximise sponsor visibility at sporting events, concerts, and festivals with full-coverage branded tents.',
    image: 'https://readdy.ai/api/search-image?query=sponsored%20sporting%20event%20outdoor%20branded%20printed%20tent%20canopy%20sponsor%20logos%20bold%20graphics%20festival%20crowd%20professional%20aerial%20photography%20vibrant%20colours&width=600&height=400&seq=3303&orientation=landscape',
  },
  {
    icon: 'ri-heart-line',
    title: 'Themed Weddings',
    desc: 'Turn your wedding into a one-of-a-kind fairytale with a custom-printed tent that tells your story.',
    image: 'https://readdy.ai/api/search-image?query=themed%20wedding%20outdoor%20custom%20printed%20stretch%20tent%20floral%20botanical%20print%20fabric%20canopy%20romantic%20luxury%20professional%20photography%20warm%20lighting%20elegant%20garden%20venue&width=600&height=400&seq=3304&orientation=landscape',
  },
];

export default function UseCases() {
  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Perfect For:
          </h2>
          <p className="text-gray-500 text-base">
            Wherever bold branding and visual impact matter most.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:-translate-y-1 transition-transform duration-300 cursor-default"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              <div className="p-5">
                <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-3">
                  <i className={`${item.icon} text-xl text-teal-400`}></i>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
