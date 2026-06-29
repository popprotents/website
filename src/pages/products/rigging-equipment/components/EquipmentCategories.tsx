import { useState } from 'react';

const poleTypes = [
  {
    id: 'aluminium',
    name: 'Aluminium',
    subtitle: 'Aluminium Pole Sets',
    description:
      'Our engineered aluminium pole sets combine a base plate with lightweight strength for easy transportation. Aluminium poles are available in modular lengths of 1.5 metres, 2 metres, and 3 metres. These come with pole connectors to allow for connection, stabilisation and assembly in elevated spaces such as rooftops.',
    note: 'This collection process is discontinued with our pool-stem cup, before knickers a stainless pole sets.',
    detail:
      'Ensuring durability and functionality, our poles include stainless steel apex pins, oval side guy rope ties, among rubber feet, and pole tops in 50mm, 100mm and 200mm sizes. You can also customise your set-up with additional accessories.',
    tags: ['Lightweight', 'Modular Lengths', 'Rooftop Ready', 'Stainless Fittings'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/dcb30959b8c6135d5ca17b220051f887.png',
  },
  {
    id: 'eucalyptus',
    name: 'Eucalyptus',
    subtitle: 'Eucalyptus Pole Sets',
    description:
      'Our engineered eucalyptus poles are super strong and are widely favoured for their natural and local appearance. They give the same degree of rigging flexibility and strength, and though some buyers appreciate preferring our aluminium options.',
    note: '',
    detail:
      'Eucalyptus poles are naturally dense and durable, offering excellent load-bearing capacity with a rustic aesthetic that suits garden parties, eco-events, and boutique hospitality venues. Each pole is treated for outdoor use and finished with galvanised steel fittings.',
    tags: ['Natural Aesthetic', 'High Strength', 'Eco-Friendly', 'Galvanised Fittings'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/750829d221766a430948356117d85b82.jpeg',
  },
];

const componentTypes = [
  {
    id: 'pole-connectors',
    name: 'Pole Connectors',
    subtitle: 'Pole Connectors',
    description:
      'Our pole connectors are precision-engineered to join pole sections securely, allowing for modular assembly at any height. Available for both aluminium and eucalyptus pole systems.',
    detail:
      'Each connector is manufactured from high-grade stainless steel or powder-coated aluminium, ensuring corrosion resistance and long-term reliability. Connectors are available in multiple diameters to match your specific pole set.',
    tags: ['Stainless Steel', 'Modular Assembly', 'Corrosion Resistant', 'Multiple Diameters'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/04a7b2b9234cebc275f051db93f5f64c.png',
  },
  {
    id: 'pole-tops',
    name: 'Pole Tops',
    subtitle: 'Pole Tops',
    description:
      'Pole tops cap the apex of each pole and provide the primary anchor point for the tent fabric. Available in rubber, plastic, and aluminium mushroom styles to suit different tent configurations.',
    detail:
      'Our range includes aluminium mushroom pole tops, rubber pole tops in 70mm, 90mm and 100mm sizes, and pole cap variants. Each style is designed to distribute load evenly across the fabric apex and prevent tearing under tension.',
    tags: ['Rubber & Aluminium Options', 'Multiple Sizes', 'Load Distribution', 'Fabric Protection'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/11f2df07e2738b8239ba073de4e2f30b.png',
  },
  {
    id: 'pole-feet',
    name: 'Pole Feet',
    subtitle: 'Pole Feet',
    description:
      'Pole feet provide a stable base for each pole, preventing slipping and protecting surfaces. Available in heavy-duty rubber and plastic variants for both indoor and outdoor use.',
    detail:
      'Our rubber pole feet are designed to grip a wide range of surfaces, including grass, concrete, decking, and tiles, without causing damage. Heavy-duty variants include a wider footprint for increased stability on soft ground.',
    tags: ['Non-Slip', 'Surface Protection', 'Indoor & Outdoor', 'Heavy-Duty Options'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/cdfe08ea4a9809b778710a338cbf7324.png',
  },
  {
    id: 'anchoring-systems',
    name: 'Anchoring Systems',
    subtitle: 'Anchoring Systems',
    description:
      'Our anchoring systems secure the tent structure to the ground or fixed surfaces. Options include universal base plates, swivel base cups, slider pole bases, and anchor base plates for hard and soft surfaces.',
    detail:
      'The range covers everything from standard ground pegs to heavy-duty base plates for permanent or semi-permanent installations. Guy rope pendant plates allow for multi-directional tensioning, ensuring a stable and professional result on any surface.',
    tags: ['Universal Base Plates', 'Swivel Cups', 'Hard Surface Options', 'Guy Rope Pendants'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/e88188af897d2b0bbb80199b537cf720.png',
  },
  {
    id: 'guy-ropes',
    name: 'Guy Ropes & Tensioning',
    subtitle: 'Guy Ropes & Tensioning',
    description:
      'Guy ropes and tensioning hardware keep your tent taut and stable in all conditions. Our range includes guy ropes, rope winders, polypropylene ratchets, and ratchet straps in various lengths and load ratings.',
    detail:
      'Proper tensioning is critical to a safe and professional tent installation. Our ratchet systems allow for precise adjustment, while our guy ropes are UV-stabilised and weather-resistant for long-term outdoor use. Strand belt sets are also available for heavy-duty applications.',
    tags: ['UV-Stabilised Ropes', 'Ratchet Tensioners', 'Multiple Lengths', 'Weather Resistant'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/5f5767181782d3b420e788b5c229a6d0.png',
  },
  {
    id: 'pegs',
    name: 'Pegs',
    subtitle: 'Pegs',
    description:
      'Ground pegs anchor guy ropes securely into soil, grass, and compacted ground. Available in standard, frame peg with eyelet, frame peg with collar, and J-peg variants.',
    detail:
      'Our pegs are manufactured from hardened steel for maximum penetration and holding strength. The range includes 710mm frame pegs with eyelet, 510mm frame pegs with collar, rubber peg caps for safety, and J-pegs for angled anchoring applications.',
    tags: ['Hardened Steel', 'Multiple Styles', 'Deep Penetration', 'Safety Caps Available'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/f1aeea0096e5275c23911359e5446d6b.png',
  },
  {
    id: 'hardware',
    name: 'Hardware',
    subtitle: 'Hardware',
    description:
      'Our hardware range covers all the small but essential fittings that complete a professional tent installation, including shackles, snap hooks, carabiners, and connector pins.',
    detail:
      'Every hardware item is manufactured to marine-grade or higher specifications, ensuring reliability under load and resistance to corrosion. The range includes AISI 316 bow shackles, snap pins, bow shackles, D-shackles, chain shackles, and carabiner hooks in multiple sizes.',
    tags: ['Marine Grade', 'Stainless Steel', 'Shackles & Snap Hooks', 'Carabiners'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/af5b1cc9d7ecb8c3567f2e0063f75976.png',
  },
];

const accessoryTypes = [
  {
    id: 'ratchet-covers',
    name: 'Ratchet Covers',
    subtitle: 'Ratchet Covers',
    description:
      'Ratchet covers slide over ratchets used with webbing guy ropes to protect the mechanism and to enhance the general finished look of a rig.',
    detail:
      'Ratchet covers are supplied in matching-colour tent fabric, available in Translucent White, White, Chino, Platinum, Taupe, Red, Black, Pink, and Blockout. A simple but effective finishing touch for a polished installation.',
    tags: ['Colour Matched', 'Fabric Covered', 'Multiple Colours', 'Professional Finish'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/746ec49245f557ad455e50eca9144e8e.jpeg',
  },
  {
    id: 'peg-covers',
    name: 'Peg Covers',
    subtitle: 'Peg Covers',
    description:
      'Peg covers cover sharp stake heads to prevent injury. They also assist in enhancing the overall finished look of a rig.',
    detail:
      'Peg covers are supplied in matching-colour tent fabric and are available in White, Chino, Platinum, Taupe, Red, and Black. Designed to fit standard ground pegs and improve both safety and aesthetics on-site.',
    tags: ['Safety First', 'Colour Matched', 'Fabric Covered', 'Standard Peg Fit'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/6caf21399552644433b6e6de4e851cca.jpeg',
  },
  {
    id: 'mushroom-top-covers',
    name: 'Mushroom Top Covers',
    subtitle: 'Mushroom Top Covers',
    description:
      'Pole top covers were introduced to increase the resistance between the aluminium centre pole top and the stretch membrane and to reduce abrasion. They also prevent the pole from marking the fabric.',
    detail:
      'Available in White, Chino, and Platinum to complement your tent colour. Mushroom top covers are a simple addition that significantly extends the life of your tent fabric at the apex contact point.',
    tags: ['Abrasion Resistant', 'Fabric Protection', 'Colour Options', 'Easy Fit'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/809d31f565ed4275124c0e44a8ac362d.jpeg',
  },
  {
    id: 'pole-socks',
    name: 'Pole Socks',
    subtitle: 'Pole Socks',
    description:
      'We offer full graphic printed pole socks in a number of our own designs. Choose ours or design your own.',
    detail:
      'Pole socks wrap around the visible section of each pole, adding a decorative or branded element to your installation. Fully custom printed options are available, ideal for brand activations, themed events, and hospitality venues.',
    tags: ['Custom Printed', 'Branded Options', 'Decorative', 'Easy Application'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/da9fd8aea6e8e8d8995f11893b5bc1c8.jpeg',
  },
  {
    id: 'ground-sheet',
    name: 'Ground Sheet',
    subtitle: 'Ground Sheet',
    description:
      'Our ground sheets provide a clean, waterproof base layer for the interior of your stretch tent installation.',
    detail:
      'Available in standard sizes to suit our tent range, ground sheets are manufactured from heavy-duty reinforced polyethylene. They protect against ground moisture, provide a clean surface underfoot, and are easy to roll up and store after use.',
    tags: ['Waterproof', 'Heavy-Duty PE', 'Multiple Sizes', 'Easy Storage'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/a4468883917d76fd2adea5e2194dd46c.png',
  },
];

const riggingToolTypes = [
  {
    id: 'pole-lifter',
    name: 'Pole Lifter',
    subtitle: 'Pole Lifter',
    description:
      'The pole lifter is an essential tool for raising and positioning centre poles during tent installation. Its ergonomic design reduces crew fatigue and speeds up the rigging process significantly.',
    detail:
      'Manufactured from high-strength steel with a powder-coated finish, the pole lifter provides secure grip and leverage when lifting poles into position. Compatible with both aluminium and eucalyptus pole sets. SKU: 4FS00221.',
    tags: ['Ergonomic Design', 'High-Strength Steel', 'Powder Coated', 'Pole Compatible'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/799e194fc6bd08fd9d36cb069f4b17c0.png',
  },
  {
    id: 'peg-remover',
    name: 'Peg Remover',
    subtitle: 'Peg Remover',
    description:
      'The peg remover makes extracting ground pegs fast and effortless, even from compacted or hard ground. A must-have for efficient pack-down after events.',
    detail:
      'The long-handled design provides maximum leverage with minimal effort, protecting your back during repeated peg extraction. Works with all standard tent pegs in our range. SKU: 4FS00219.',
    tags: ['Long Handle', 'Maximum Leverage', 'All Peg Types', 'Fast Pack-Down'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/3484ecbcc7aadb2911be5ff3d2515d61.png',
  },
  {
    id: 'hydraulic-pole-lifter',
    name: 'Hydraulic Pole Lifter',
    subtitle: 'Hydraulic Pole Lifter',
    description:
      'The hydraulic pole lifter is designed for heavy-duty installations where manual lifting is impractical. It provides controlled, powerful lifting for large or heavy pole configurations.',
    detail:
      'Featuring a hydraulic mechanism for smooth, controlled operation, this tool is ideal for commercial installations, large event setups, and situations where crew numbers are limited. Reduces injury risk and speeds up installation significantly. SKU: 4FS00223.',
    tags: ['Hydraulic Mechanism', 'Heavy-Duty', 'Controlled Lifting', 'Injury Prevention'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/ae40f6c2320e3ab19d263beeb875abe9.png',
  },
  {
    id: 'pole-guiding-tool',
    name: 'Pole Guiding Tool',
    subtitle: 'Pole Guiding Tool',
    description:
      'The pole guiding tool assists in accurately positioning and guiding poles into base plates and connectors during assembly, ensuring precise alignment every time.',
    detail:
      'Manufactured from polished stainless steel, the pole guiding tool is lightweight yet strong. It slots over the pole end to guide it into position without damaging the pole surface or fittings. Essential for rooftop and elevated installations. SKU: 4FS00224.',
    tags: ['Stainless Steel', 'Precision Alignment', 'Lightweight', 'Elevated Installs'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/8d36e26aeb8ea77ef22857a74070ea88.png',
  },
];

const tentBagTypes = [
  {
    id: 'box-tent-bags',
    name: 'Box Tent Bags',
    subtitle: 'Box Tent Bags',
    description:
      'Featuring no troublesome zips, our box tent bags fold out flat for easy tent removal, and wrap up tight with metal buckle fasteners.',
    detail:
      'Box Tent Bags are available in a range of sizes. Windowed options are available on request for easy tent identification. Constructed from durable PVC vinyl with super-strong sewn-in webbing shoulder straps and carry handles at all critical points. Carry handles feature PVC piping to ensure a comfortable grip.',
    tags: ['No Zips', 'Metal Buckle Fasteners', 'Multiple Sizes', 'Window Option Available'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/827ab16a278a0184de051d66a22cc817.jpeg',
  },
  {
    id: 'barrel-tent-bags',
    name: 'Barrel Tent Bags',
    subtitle: 'Top-closing Barrel Tent Bags',
    description:
      'These bags are guaranteed watertight when closed. Tents stuff into the bag and the top of the bag rolls down and is tightly secured with a durable PVC clip. No zips. No trouble!',
    detail:
      'Top-closing Tent Barrel Bags are available in a range of sizes. The roll-top closure ensures no water can enter the bag when properly closed, making these ideal for outdoor storage and transport in all weather conditions.',
    tags: ['Watertight Closure', 'Roll-Top Design', 'No Zips', 'Multiple Sizes'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/593970c4241e748366dc62cd6e45f769.jpeg',
  },
  {
    id: 'pole-bags',
    name: 'Pole Bags',
    subtitle: 'Pole Bags',
    description:
      'Poles slide in and the top of the bag rolls down and is secured with a durable PVC clip. Again, the top-rolldown feature ensures no water can get into the bag when properly closed.',
    detail:
      'Pole bags are sized to accommodate standard aluminium and eucalyptus pole lengths. The long cylindrical design keeps poles organised and protected during transport, preventing damage to pole surfaces and fittings.',
    tags: ['Watertight Roll-Top', 'Pole Length Sizing', 'PVC Clip Closure', 'Protects Pole Surfaces'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/7efd36f1baf361d87d6a4c4dd919a8b4.jpeg',
  },
  {
    id: 'sidewall-bags',
    name: 'Sidewall Bags',
    subtitle: 'Sidewall Bags',
    description:
      'Sidewall bags zip open for ease of access and return. Designed specifically to store and transport tent sidewall panels cleanly and efficiently.',
    detail:
      'The flat, elongated design of sidewall bags keeps panels wrinkle-free and easy to locate on-site. Heavy-duty zip closure and reinforced handles make loading and unloading quick and straightforward.',
    tags: ['Zip Closure', 'Flat Design', 'Easy Access', 'Reinforced Handles'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/0d4e60cef75fc4758d32778090665507.jpeg',
  },
  {
    id: 'accessory-bags',
    name: 'Accessory Bags',
    subtitle: 'Accessory Bags',
    description:
      'Store your loose components in these handy see-thru accessory bags. Perfect for keeping small hardware, pegs, and fittings organised and easy to find on-site.',
    detail:
      'Accessory bags feature a clear PVC panel for quick visual identification of contents without unpacking. Available in multiple sizes to suit different component sets. Ideal for pegs, ratchets, connectors, and other small hardware items.',
    tags: ['See-Through Panel', 'Multiple Sizes', 'Quick Identification', 'Small Hardware'],
    image: 'https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/13c1b7e348816ea7cec9e90e3484ac62.jpeg',
  },
];

export default function EquipmentCategories() {
  const [activePoleTab, setActivePoleTab] = useState('aluminium');
  const [activeComponentTab, setActiveComponentTab] = useState('pole-connectors');
  const [activeAccessoryTab, setActiveAccessoryTab] = useState('ratchet-covers');
  const [activeRiggingToolTab, setActiveRiggingToolTab] = useState('pole-lifter');
  const [activeTentBagTab, setActiveTentBagTab] = useState('box-tent-bags');

  const activePole = poleTypes.find((p) => p.id === activePoleTab) ?? poleTypes[0];
  const activeComponent = componentTypes.find((c) => c.id === activeComponentTab) ?? componentTypes[0];
  const activeAccessory = accessoryTypes.find((a) => a.id === activeAccessoryTab) ?? accessoryTypes[0];
  const activeRiggingTool = riggingToolTypes.find((t) => t.id === activeRiggingToolTab) ?? riggingToolTypes[0];
  const activeTentBag = tentBagTypes.find((b) => b.id === activeTentBagTab) ?? tentBagTypes[0];

  return (
    <section className="py-4 bg-white">

      {/* ── Pole Set Options ── */}
      <div id="pole-set-options" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Pole Set Options</h2>
            <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
              Our poles are available in two different options and we have developed unique rigging systems and components for each option.
              Components for each pole type are not interchangeable, so your choice will depend on your rigging style and logistics.
              Items can be purchased as complete sets or as individual components, and rigging tools and guy rope carry bags are also available.
            </p>
          </div>

          <div className="flex gap-3 mb-10 flex-wrap">
            {poleTypes.map((pole) => (
              <button
                key={pole.id}
                type="button"
                onClick={() => setActivePoleTab(pole.id)}
                className={`px-6 py-2.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activePoleTab === pole.id
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {pole.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div className="w-full h-[420px] rounded-xl overflow-hidden">
              <img
                key={activePole.id}
                src={activePole.image}
                alt={activePole.name}
                className="w-full h-full object-cover object-center animate-[fadeIn_0.4s_ease-in-out]"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">{activePole.subtitle}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{activePole.description}</p>
              {activePole.note && (
                <p className="text-gray-400 text-xs italic leading-relaxed mb-4">{activePole.note}</p>
              )}
              <p className="text-gray-500 text-sm leading-relaxed mb-7">{activePole.detail}</p>
              <div className="flex flex-wrap gap-2">
                {activePole.tags.map((tag) => (
                  <span key={tag} className="bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tent Components ── */}
      <div id="tent-components" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Tent Components</h2>
            <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
              Every component in our range is manufactured to exacting standards. From connectors and pole tops to anchoring systems and hardware, these are the building blocks of a reliable, professional stretch tent installation.
            </p>
          </div>

          {/* Component tab pills */}
          <div className="flex gap-2 mb-10 flex-wrap">
            {componentTypes.map((comp) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => setActiveComponentTab(comp.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeComponentTab === comp.id
                    ? 'bg-teal-500 text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {comp.name}
              </button>
            ))}
          </div>

          {/* Content - text LEFT, image RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Text */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">{activeComponent.subtitle}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{activeComponent.description}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-7">{activeComponent.detail}</p>
              <div className="flex flex-wrap gap-2">
                {activeComponent.tags.map((tag) => (
                  <span key={tag} className="bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="w-full h-[420px] rounded-xl overflow-hidden">
              <img
                key={activeComponent.id}
                src={activeComponent.image}
                alt={activeComponent.subtitle}
                className="w-full h-full object-cover object-center animate-[fadeIn_0.4s_ease-in-out]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Accessories ── */}
      <div id="accessories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Accessories</h2>
            <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
              Our accessories range is designed to enhance the finish, safety, and longevity of your stretch tent installation. From colour-matched covers to custom printed pole socks and ground sheets.
            </p>
          </div>

          {/* Accessory tab pills */}
          <div className="flex gap-2 mb-10 flex-wrap">
            {accessoryTypes.map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => setActiveAccessoryTab(acc.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeAccessoryTab === acc.id
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 border border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {acc.name}
              </button>
            ))}
          </div>

          {/* Content - image LEFT, text RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Image */}
            <div className="w-full h-[420px] rounded-xl overflow-hidden">
              <img
                key={activeAccessory.id}
                src={activeAccessory.image}
                alt={activeAccessory.subtitle}
                className="w-full h-full object-cover object-center animate-[fadeIn_0.4s_ease-in-out]"
              />
            </div>

            {/* Text */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">{activeAccessory.subtitle}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{activeAccessory.description}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-7">{activeAccessory.detail}</p>
              <div className="flex flex-wrap gap-2">
                {activeAccessory.tags.map((tag) => (
                  <span key={tag} className="bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Rigging Tools ── */}
      <div id="rigging-tools" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Rigging Tools</h2>
            <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
              Professional-grade tools engineered for fast, safe, and efficient tent installation and dismantle. Each tool is purpose-built to reduce setup time and minimise crew fatigue.
            </p>
          </div>

          {/* Tool tab pills */}
          <div className="flex gap-2 mb-10 flex-wrap">
            {riggingToolTypes.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveRiggingToolTab(tool.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeRiggingToolTab === tool.id
                    ? 'bg-teal-500 text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {tool.name}
              </button>
            ))}
          </div>

          {/* Content - text LEFT, image RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Text */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">{activeRiggingTool.subtitle}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{activeRiggingTool.description}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-7">{activeRiggingTool.detail}</p>
              <div className="flex flex-wrap gap-2">
                {activeRiggingTool.tags.map((tag) => (
                  <span key={tag} className="bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="w-full h-[420px] rounded-xl overflow-hidden">
              <img
                key={activeRiggingTool.id}
                src={activeRiggingTool.image}
                alt={activeRiggingTool.subtitle}
                className="w-full h-full object-cover object-center animate-[fadeIn_0.4s_ease-in-out]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Tent Bags ── */}
      <div id="tent-bags" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Tent Bags</h2>
            <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
              Hardwearing and practical, our bags are made to last, just like our tents. Constructed from durable PVC vinyl, designed to withstand the rigours of daily transport, equipped with super-strong sewn-in webbing shoulder straps and carry handles at all critical points.
            </p>
          </div>

          {/* Bag tab pills */}
          <div className="flex gap-2 mb-10 flex-wrap">
            {tentBagTypes.map((bag) => (
              <button
                key={bag.id}
                type="button"
                onClick={() => setActiveTentBagTab(bag.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTentBagTab === bag.id
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 border border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {bag.name}
              </button>
            ))}
          </div>

          {/* Content - image LEFT, text RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Image */}
            <div className="w-full h-[420px] rounded-xl overflow-hidden">
              <img
                key={activeTentBag.id}
                src={activeTentBag.image}
                alt={activeTentBag.subtitle}
                className="w-full h-full object-cover object-center animate-[fadeIn_0.4s_ease-in-out]"
              />
            </div>

            {/* Text */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">{activeTentBag.subtitle}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{activeTentBag.description}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-7">{activeTentBag.detail}</p>
              <div className="flex flex-wrap gap-2">
                {activeTentBag.tags.map((tag) => (
                  <span key={tag} className="bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
