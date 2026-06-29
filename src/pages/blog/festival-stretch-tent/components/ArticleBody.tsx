import { Link } from 'react-router-dom';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4 leading-snug">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg md:text-xl font-bold text-gray-800 mt-8 mb-3">
      {children}
    </h3>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gray-600 text-base leading-relaxed mb-4">
      {children}
    </p>
  );
}

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-teal-50 border-l-4 border-teal-400 rounded-r-xl px-6 py-5 my-6">
      <div className="flex items-start gap-3">
        <i className="ri-lightbulb-line text-teal-500 text-xl mt-0.5 shrink-0"></i>
        <p className="text-teal-800 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

interface BenefitCardProps {
  icon: string;
  title: string;
  description: string;
}

function BenefitCard({ icon, title, description }: BenefitCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col gap-3">
      <div className="w-11 h-11 flex items-center justify-center bg-teal-50 rounded-xl">
        <i className={`${icon} text-teal-500 text-xl`}></i>
      </div>
      <h4 className="font-bold text-gray-900 text-base leading-snug">{title}</h4>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

interface SizeRowProps {
  size: string;
  capacity: string;
  dimensions: string;
}

function SizeRow({ size, capacity, dimensions }: SizeRowProps) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="w-10 h-10 flex items-center justify-center bg-gray-900 text-white rounded-xl font-extrabold text-xs shrink-0">
        {size}
      </div>
      <div className="flex-1">
        <p className="font-bold text-gray-900 text-sm">{capacity}</p>
        <p className="text-gray-400 text-xs mt-0.5">{dimensions}</p>
      </div>
    </div>
  );
}

interface InstallCardProps {
  icon: string;
  title: string;
  description: string;
}

function InstallCard({ icon, title, description }: InstallCardProps) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 flex items-center justify-center bg-teal-50 rounded-xl shrink-0">
        <i className={`${icon} text-teal-500 text-lg`}></i>
      </div>
      <div>
        <h4 className="font-bold text-gray-900 text-base mb-1">{title}</h4>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

const benefits: BenefitCardProps[] = [
  {
    icon: 'ri-settings-3-line',
    title: 'Versatility',
    description: 'Stretch tents can be configured in various ways, allowing you to create a layout that fits your event\'s specific needs, from fully enclosed spaces to open-air pavilions.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Durability',
    description: 'Made from high-quality materials, our festival stretch tents are built to withstand various weather conditions, ensuring your event runs smoothly no matter what.',
  },
  {
    icon: 'ri-palette-line',
    title: 'Aesthetic Appeal',
    description: 'With their sleek, modern look, stretch tents add a touch of elegance and style to any event. They come in a variety of colours and can be customised to match your festival\'s theme.',
  },
  {
    icon: 'ri-expand-left-right-line',
    title: 'Flexibility in Size & Shape',
    description: 'Whether you\'re hosting a small, intimate gathering or a large-scale festival, stretch tents are available in multiple sizes and shapes to accommodate your needs.',
  },
];

const sizeGuide: SizeRowProps[] = [
  { size: 'S', capacity: 'Small Events (up to 200 people)', dimensions: 'Approx. 30×40 feet' },
  { size: 'M', capacity: 'Medium Events (200–500 people)', dimensions: 'Approx. 40×60 feet' },
  { size: 'L', capacity: 'Large Events (500+ people)', dimensions: '65×100 feet or larger' },
];

const installCards: InstallCardProps[] = [
  {
    icon: 'ri-user-star-line',
    title: 'Professional Installation',
    description: 'Our experienced team handles every aspect of the installation process, from site assessment to final setup. We ensure your tent is securely anchored, properly tensioned, and meets all safety standards.',
  },
  {
    icon: 'ri-tools-line',
    title: 'Flexible Setup Options',
    description: 'Whether you need a tent set up on a flat field, a sloping hill, or an urban rooftop, our team has the expertise to adapt to various environments and the unique requirements of your event site.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Ongoing Support',
    description: 'In addition to installation, we provide ongoing support throughout your event. Should any issues arise, our team is on standby to address them promptly, ensuring your event runs smoothly.',
  },
];

const safetyItems = [
  {
    icon: 'ri-fire-line',
    title: 'Fire Safety',
    description: 'Our stretch tents are made from fire-retardant materials, reducing the risk of fire hazards. We also ensure that all installations comply with local fire regulations.',
  },
  {
    icon: 'ri-building-2-line',
    title: 'Structural Integrity',
    description: 'Our tents are designed to withstand various weather conditions, ensuring structural integrity throughout your event. We conduct thorough inspections before and after installation.',
  },
  {
    icon: 'ri-file-list-3-line',
    title: 'Compliance with Local Regulations',
    description: 'We are well-versed in local regulations and permits required for outdoor events. Our team ensures all necessary permits are obtained and the installation complies with local building codes.',
  },
];

export default function ArticleBody() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* Hero image */}
      <div className="rounded-2xl overflow-hidden mb-10 w-full h-72 md:h-96 bg-gray-100">
        <img
          src="https://popprotents.com/wp-content/uploads/2024/09/20230302-min-1024x683.png"
          alt="Festival Stretch Tent"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Intro */}
      <Paragraph>
        When planning an outdoor music festival, one of the most critical decisions you&apos;ll make is choosing the right festival stretch tent. The tent serves as the centrepiece of your event, providing not only shelter from the elements but also setting the tone and atmosphere for your festival.
      </Paragraph>
      <Paragraph>
        At Pop Pro Tents, we specialise in offering a wide range of high-quality stretch tents that cater to all your festival needs. In this comprehensive guide, we&apos;ll walk you through everything you need to consider when selecting the perfect festival stretch tent for your event.
      </Paragraph>

      {/* Why Choose */}
      <SectionHeading>Why Choose a Festival Stretch Tent?</SectionHeading>
      <Paragraph>
        A festival stretch tent is more than just a cover; it&apos;s a statement piece that enhances the overall aesthetic of your event. These tents are known for their versatility, durability, and unique design, making them a popular choice for outdoor events like music festivals.
      </Paragraph>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 mb-8">
        {benefits.map((b) => (
          <BenefitCard key={b.title} {...b} />
        ))}
      </div>

      {/* Size and Capacity */}
      <SectionHeading>Consider the Size and Capacity</SectionHeading>
      <Paragraph>
        One of the first things to consider when choosing a festival stretch tent is the size and capacity. The size of the tent you need will depend on the number of attendees and the type of activities planned.
      </Paragraph>

      <SubHeading>Estimating the Number of Guests</SubHeading>
      <Paragraph>
        Consider how many people will be attending your festival. Will there be a main stage with a large crowd gathered in front of it, or smaller, more intimate performance areas?
      </Paragraph>

      <div className="bg-gray-50 rounded-2xl p-6 mt-4 mb-6">
        {sizeGuide.map((row) => (
          <SizeRow key={row.size} {...row} />
        ))}
      </div>

      <SubHeading>Accounting for Activities</SubHeading>
      <Paragraph>
        In addition to the number of guests, consider the types of activities you&apos;ll be hosting under the tent. Will there be seating, food and drink stations, or merchandise booths? Ensure you factor in enough space for these elements when choosing your tent size.
      </Paragraph>

      <TipBox>
        Always add a 15–20% buffer to your estimated guest count when sizing your tent. This accounts for movement, staging, catering areas, and any last-minute additions to your event layout.
      </TipBox>

      {/* Location and Terrain */}
      <SectionHeading>Location and Terrain Considerations</SectionHeading>
      <Paragraph>
        The location and terrain of your festival site play a significant role in the type of festival stretch tent you choose. Here are some key factors to consider:
      </Paragraph>

      <SubHeading>Ground Surface</SubHeading>
      <Paragraph>
        Stretch tents can be installed on various surfaces, including grass, sand, gravel, and concrete. However, the installation process and equipment needed may vary depending on the terrain. A grassy area may require additional stakes, while a concrete surface might need weighted ballast to secure the tent.
      </Paragraph>

      <SubHeading>Weather Conditions</SubHeading>
      <Paragraph>
        Consider the weather conditions expected during your event. If you anticipate strong winds, rain, or intense sunlight, you&apos;ll want to choose a tent that offers adequate protection and stability.
      </Paragraph>

      <SubHeading>Accessibility and Layout</SubHeading>
      <Paragraph>
        Think about the accessibility of your festival site. Ensure there&apos;s enough space for the tent to be transported and set up without any obstructions. The flexibility of stretch tents allows them to be configured in ways that maximise space while enhancing the visual appeal of your event.
      </Paragraph>

      {/* Customisation */}
      <SectionHeading>Customisation and Branding</SectionHeading>
      <Paragraph>
        One of the biggest advantages of choosing a festival stretch tent is the ability to customise it to match your festival&apos;s theme and brand.
      </Paragraph>

      <SubHeading>Colour Options</SubHeading>
      <Paragraph>
        Choose from a variety of colours to match your festival&apos;s theme or your brand&apos;s colour scheme. Whether you prefer a classic white tent or something more vibrant, we&apos;ve got you covered.
      </Paragraph>

      <SubHeading>Logo and Branding</SubHeading>
      <Paragraph>
        Make your festival tent truly unique by adding your logo or custom graphics. This not only enhances the aesthetic appeal but also reinforces your brand presence at the event.
      </Paragraph>

      {/* Inline image */}
      <div className="rounded-2xl overflow-hidden my-10 w-full h-64 md:h-80 bg-gray-100">
        <img
          src="https://static.readdy.ai/image/cc76d5b6a7aaf501c0585351e7df27e6/a4859d0eb18f640f3eafc3dcc22d9cc6.png"
          alt="Festival tent rental"
          className="w-full h-full object-cover object-top"
        />
      </div>

      <SubHeading>Lighting and Decor</SubHeading>
      <Paragraph>
        Transform your stretch tent into a magical space with the right lighting and decor. Whether you want to create a cosy, intimate atmosphere with string lights and lanterns or a vibrant, energetic vibe with colourful LED lights, our team can help you design the perfect setting.
      </Paragraph>

      {/* Renting vs Buying */}
      <SectionHeading>Renting vs. Buying a Festival Stretch Tent</SectionHeading>
      <Paragraph>
        When planning your festival, one crucial decision is whether to rent or buy a festival stretch tent. Both options have their advantages, and the best choice depends on your long-term needs and budget.
      </Paragraph>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 mb-4">
        <div className="bg-teal-50 rounded-2xl p-6">
          <div className="w-10 h-10 flex items-center justify-center bg-teal-400 rounded-xl mb-4">
            <i className="ri-hand-coin-line text-white text-lg"></i>
          </div>
          <h4 className="font-bold text-gray-900 text-base mb-2">Renting a Stretch Tent</h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            A cost-effective solution, especially if you&apos;re hosting a one-time event or have budget constraints. Renting allows you to access high-quality tents without the upfront cost of purchasing one.
          </p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-6">
          <div className="w-10 h-10 flex items-center justify-center bg-gray-900 rounded-xl mb-4">
            <i className="ri-store-2-line text-white text-lg"></i>
          </div>
          <h4 className="font-bold text-gray-900 text-base mb-2">Buying a Stretch Tent</h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            If you host multiple events throughout the year, purchasing a stretch tent might be a more economical choice in the long run. Owning a tent gives you the flexibility to use it whenever needed.
          </p>
        </div>
      </div>

      {/* Installation */}
      <SectionHeading>Tent Installation and Setup</SectionHeading>
      <Paragraph>
        Proper installation is crucial to the safety and success of your event. Stretch tents require skilled professionals to ensure they are securely anchored and properly tensioned. Here&apos;s what you can expect when you choose Pop Pro Tents for your festival stretch tent:
      </Paragraph>

      <div className="flex flex-col gap-6 mt-6 bg-gray-50 rounded-2xl p-8">
        {installCards.map((card) => (
          <InstallCard key={card.title} {...card} />
        ))}
      </div>

      {/* Safety */}
      <SectionHeading>Safety and Compliance</SectionHeading>
      <Paragraph>
        Safety is paramount when hosting a large outdoor event. When choosing a festival stretch tent, it&apos;s essential to ensure it meets all safety and compliance standards.
      </Paragraph>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {safetyItems.map((item) => (
          <div key={item.title} className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-teal-50 rounded-xl">
              <i className={`${item.icon} text-teal-500 text-lg`}></i>
            </div>
            <h4 className="font-bold text-gray-900 text-sm leading-snug">{item.title}</h4>
            <p className="text-gray-500 text-xs leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Conclusion */}
      <SectionHeading>Conclusion</SectionHeading>
      <Paragraph>
        Choosing the perfect festival stretch tent is a crucial step in planning a successful outdoor music festival. From size and capacity considerations to location, customisation, and safety, there are many factors to take into account.
      </Paragraph>
      <Paragraph>
        At Pop Pro Tents, we&apos;re here to help you every step of the way. With our wide selection of high-quality stretch tents, expert installation services, and commitment to safety and compliance, you can trust us to provide the ideal solution for your event.
      </Paragraph>
      <Paragraph>
        Contact us today to discuss your event needs and find out how we can make your festival a memorable success.
      </Paragraph>

      {/* Internal links */}
      <div className="flex flex-wrap gap-3 mt-6">
        <Link
          to="/products/custom-stretch-tents"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-tent-line"></i>
          Custom Tents
        </Link>
        <Link
          to="/blog/stretch-tent-rentals-guide-tips-considerations"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-book-open-line"></i>
          Rental Guide
        </Link>
        <Link
          to="/blog/enhance-festival-appeal-stretch-tents"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-article-line"></i>
          Festival Appeal Guide
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-mail-line"></i>
          Get a Quote
        </Link>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-100">
        <span className="text-xs text-gray-400 mr-1 self-center">Tags:</span>
        {['Stretch Tents', 'Music Festival', 'Outdoor Events', 'Tent Rental', 'Event Planning', 'Festival Setup'].map((tag) => (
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
