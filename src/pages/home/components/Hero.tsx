import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100vh+6rem)] flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/8e53864c73eeb108ff30d79be60e0f18.png"
          alt="Freeform Stretch Tents"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <div className="space-y-6">
          <div className="flex justify-center mb-2">
            <img
              src="https://storage.readdy-site.link/project_files/42052780-1edd-4dba-a4b7-d328b9294392/b7d11bd8-be38-43e1-bb01-298b85d7074a_Pop-Pro-Tents_Sub-Logo02.png?v=4be0a3db80b9b46bfc678dfc030fae8d"
              alt="Pop Pro Tents Sub Logo"
              className="w-32 md:w-40 object-contain drop-shadow-lg"
            />
          </div>
          <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto">
            Welcome to Pop Pro Tents®, your go-to creative studio specializing in custom stretch tent rentals.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <Link to="/products" className="bg-teal-400 hover:bg-teal-500 text-white px-8 py-4 rounded-lg text-base font-semibold transition-all transform hover:scale-105 whitespace-nowrap">
              EXPLORE PRODUCTS
            </Link>
            <Link to="/contact" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white px-8 py-4 rounded-lg text-base font-semibold transition-all whitespace-nowrap">
              CONTACT US
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <i className="ri-award-line text-3xl text-white"></i>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">20+</div>
                <div className="text-sm text-white/90">Years Experience</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <i className="ri-global-line text-3xl text-white"></i>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">ISO</div>
                <div className="text-sm text-white/90">Certified Quality</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <i className="ri-shield-check-line text-3xl text-white"></i>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-sm text-white/90">Quality Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="ri-arrow-down-line text-3xl text-white"></i>
      </div>
    </section>
  );
}