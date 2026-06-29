import { Link } from 'react-router-dom';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4 leading-snug">
      {children}
    </h2>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gray-600 text-base leading-relaxed mb-4">
      {children}
    </p>
  );
}

const fabricFeatures = [
  {
    icon: 'ri-shield-check-line',
    title: 'Durability',
    desc: 'High-quality polyester & nylon blend, tear-resistant with high abrasion and UV resistance.',
  },
  {
    icon: 'ri-drop-line',
    title: 'Waterproof',
    desc: 'Hydrophobic coating repels rain and prevents mold & mildew from forming on the fabric.',
  },
  {
    icon: 'ri-bubble-chart-line',
    title: 'Breathability',
    desc: 'Allows air to circulate freely, preventing condensation build-up inside the tent.',
  },
  {
    icon: 'ri-scales-line',
    title: 'Lightweight',
    desc: 'Easy to transport and set up without sacrificing strength or longevity.',
  },
  {
    icon: 'ri-brush-line',
    title: 'Easy to Clean',
    desc: 'Minimal effort to remove dirt and grime. Dries quickly so you can pack up fast.',
  },
  {
    icon: 'ri-sun-line',
    title: 'Versatility',
    desc: 'Suitable for hot deserts to arctic tundra. UV resistant so colours won\'t fade over time.',
  },
];

export default function ArticleBody() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* Hero image */}
      <div className="rounded-2xl overflow-hidden mb-10 w-full h-72 md:h-96 bg-gray-100">
        <img
          src="https://popprotents.com/wp-content/uploads/2023/10/PXL_20220506_183543447.jpg"
          alt="Stretch tent fabric"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Intro */}
      <Paragraph>
        Tent fabrics are an essential part of outdoor events. They provide shelter, privacy, and comfort, making outdoor events more enjoyable. However, not all tent fabrics are created equal. While renting or purchasing a tent, we need to make sure that what the type of fabric it is made of.
      </Paragraph>
      <Paragraph>
        At our company, we take pride in our superior stretch tent fabrics, which offer numerous benefits over other fabrics.
      </Paragraph>

      {/* Feature cards overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 my-10">
        {fabricFeatures.map((f) => (
          <div key={f.title} className="bg-gray-50 rounded-2xl p-5 flex flex-col gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-teal-50 rounded-xl">
              <i className={`${f.icon} text-teal-500 text-xl`}></i>
            </div>
            <h3 className="font-bold text-gray-900 text-sm">{f.title}</h3>
            <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Durability */}
      <SectionHeading>Durability</SectionHeading>
      <Paragraph>
        One of the most critical factors when it comes to tent fabrics is durability. Our stretch tent fabrics are made of high-quality materials that are designed to withstand the rigors of outdoor use. We use a combination of polyester and nylon to create a fabric that is both strong and durable.
      </Paragraph>
      <Paragraph>
        These materials are known for their strength and ability to resist wear and tear. Our fabrics are tear-resistant and have high abrasion resistance, ensuring they can withstand wear and tear over time. Additionally, they have a higher UV resistance, protecting them from the sun&apos;s harmful rays. Unlike other fabrics that may rip or tear easily, our tent fabrics are designed to last for years, providing you with a reliable shelter for all your outdoor events.
      </Paragraph>

      {/* Waterproof */}
      <SectionHeading>Waterproof</SectionHeading>
      <Paragraph>
        Another important feature of stretch tent fabrics is their ability to repel water. Outdoor events can be ruined by unexpected rain showers, and a leaky tent is the last thing you want to deal with in the middle of the night. Our stretch tent fabrics are coated with a waterproof layer.
      </Paragraph>
      <Paragraph>
        We use materials with hydrophobic properties that ensures you stay dry, even in the heaviest of rainstorms. The coating also helps to prevent mold and mildew from forming on the fabric, which can be a common issue with other types of stretch tent fabrics.
      </Paragraph>

      {/* Inline image */}
      <div className="rounded-2xl overflow-hidden my-10 w-full h-64 md:h-80 bg-gray-100">
        <img
          src="https://popprotents.com/wp-content/uploads/2023/10/tretch-Tent-Fabrics-Outperform-Other-Fabrics-1024x683.png"
          alt="Stretch Tent Fabrics"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Breathability */}
      <SectionHeading>Breathability</SectionHeading>
      <Paragraph>
        While it&apos;s important for a tent to be waterproof, it&apos;s equally important for it to be breathable. Our tent fabrics are designed to allow air to circulate, preventing condensation from building up inside the tent. This is especially important in colder climates, where condensation can quickly lead to damp and uncomfortable sleeping conditions.
      </Paragraph>
      <Paragraph>
        Our stretch tent fabrics strike the perfect balance between waterproofing and breathability, ensuring you stay comfortable and dry throughout your outdoor events.
      </Paragraph>

      {/* Lightweight */}
      <SectionHeading>Lightweight</SectionHeading>
      <Paragraph>
        One of the biggest advantages of our tent fabrics is their lightweight nature. When it comes to outdoor events, weight is a crucial factor. Our tent fabrics are designed to be lightweight, making them easy to transport and set up. We use materials that are both lightweight and durable, ensuring that your tent will last for many events to come.
      </Paragraph>
      <Paragraph>
        Additionally, the lightweight design means that you can carry more gear with you on your events without being weighed down. Despite their lightweight construction, our stretch tent fabrics are still incredibly durable, ensuring you get the best of both worlds.
      </Paragraph>

      {/* Easy to Clean */}
      <SectionHeading>Easy to Clean</SectionHeading>
      <Paragraph>
        Cleaning a tent after an event can be a real hassle, especially if the fabric is prone to staining. Our tent fabrics are designed to be easy to clean, requiring minimal effort to remove dirt, grime, and other debris. This makes post-event clean-up a breeze, and ensures your tent is always in top condition for your next events.
      </Paragraph>
      <Paragraph>
        Additionally, they dry quickly, allowing you to pack up your tent and move on without delay.
      </Paragraph>

      {/* Versatility */}
      <SectionHeading>Versatility</SectionHeading>
      <Paragraph>
        Our tent fabrics are incredibly versatile, making them suitable for a wide range of camping conditions. Whether you&apos;re camping in the hot desert sun or the freezing temperatures of the arctic tundra, our tent fabrics will provide you with the protection you need. They are also resistant to UV radiation, ensuring they won&apos;t fade or degrade over time.
      </Paragraph>

      {/* Conclusion */}
      <SectionHeading>Conclusion</SectionHeading>
      <Paragraph>
        Pop Pro Tents fabrics are the best choice for outdoor enthusiasts who want a reliable and durable shelter for their camping trips and outdoor events. From their superior durability and waterproofing to their lightweight nature and ease of cleaning, our tent fabrics offer a range of benefits that set them apart from other fabrics on the market.
      </Paragraph>
      <Paragraph>
        If you&apos;re in the market for a new tent, we highly recommend giving our tent fabrics a try.
      </Paragraph>

      {/* CTA links */}
      <div className="flex flex-wrap gap-3 mt-6">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-teal-400 hover:bg-teal-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-mail-line"></i>
          Contact Us Today
        </Link>
        <Link
          to="/products/fabric-and-colours"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-palette-line"></i>
          View Fabrics &amp; Colours
        </Link>
        <Link
          to="/products/custom-stretch-tents"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-tent-line"></i>
          Our Tent Range
        </Link>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-100">
        <span className="text-xs text-gray-400 mr-1 self-center">Tags:</span>
        {['Stretch Tents', 'Tent Fabrics', 'Waterproof', 'Durability', 'Outdoor Events', 'Event Planning'].map((tag) => (
          <span
            key={tag}
            className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded-full font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
