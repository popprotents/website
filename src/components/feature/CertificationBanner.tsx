export default function CertificationBanner() {
  return (
    <div className="relative overflow-hidden" style={{ minHeight: '260px' }}>
      <img
        src="https://readdy.ai/api/search-image?query=luxury%20outdoor%20event%20tent%20setup%20at%20dusk%2C%20warm%20amber%20lighting%2C%20elegant%20furniture%20inside%20a%20large%20stretch%20tent%2C%20moody%20atmospheric%20photography%2C%20dark%20rich%20tones%2C%20cinematic%20wide%20angle%2C%20high%20end%20hospitality%20venue%2C%20no%20people%2C%20deep%20shadows%20and%20golden%20highlights&width=1400&height=400&seq=certbanner01&orientation=landscape"
        alt="Certification banner background"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center gap-10 md:gap-0 justify-between">
        <div className="text-white text-center md:text-left md:w-48 shrink-0">
          <p className="text-xs uppercase tracking-widest text-teal-300 font-semibold mb-1">Certified &amp; Tested</p>
          <h3 className="text-2xl font-bold leading-tight">Industry<br />Accreditations</h3>
        </div>

        <div className="hidden md:block w-px h-24 bg-white/20 mx-8" />

        <div className="flex flex-col sm:flex-row gap-10 flex-1 justify-around items-center">
          <img
            src="https://storage.readdy-site.link/project_files/42052780-1edd-4dba-a4b7-d328b9294392/78abb78a-49f4-4e3f-b273-43fef839d29d_A-Asset-46.png?v=181ccbbb11ba45f0462706ce25da16e4"
            alt="Fire Rated Badge"
            className="h-36 w-auto object-contain drop-shadow-lg"
          />
          <img
            src="https://storage.readdy-site.link/project_files/42052780-1edd-4dba-a4b7-d328b9294392/034421ae-f0b6-4650-8b54-6ef26e6bfe80_A-Asset-56.png?v=4582e21d6f2544c7f3cd85d102803084"
            alt="Fire Rated Badge"
            className="h-36 w-auto object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
