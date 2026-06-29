import { Link } from 'react-router-dom';

function SectionHeading({ number, children }: { number?: string; children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4 leading-snug flex items-start gap-3">
      {number && (
        <span className="shrink-0 w-9 h-9 flex items-center justify-center bg-teal-400 text-white rounded-xl text-base font-extrabold mt-0.5">
          {number}
        </span>
      )}
      <span>{children}</span>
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

const reasons = [
  {
    number: '1',
    title: 'Versatility in Design and Layout',
    body: [
      'Stretch tents are renowned for their adaptability, allowing them to fit into almost any location, no matter the terrain. Unlike traditional event tents with rigid structures, stretch tents can be set up in various configurations, making them ideal for both large and small events.',
      "Whether you're hosting a wedding in a sprawling garden or a corporate event on a rooftop, stretch rental tents can be customized to suit the space.",
    ],
    icon: 'ri-layout-grid-line',
  },
  {
    number: '2',
    title: 'Aesthetic Appeal',
    body: [
      'One of the primary reasons many event planners opt for stretch tents is their modern and elegant appearance. The sleek, flowing lines of a stretch rental tent add a touch of sophistication to any event, making it stand out.',
      "Whether you're aiming for a chic, minimalist look or a more extravagant setup, a tent provides a stunning backdrop that enhances the overall aesthetic of your event.",
    ],
    icon: 'ri-star-line',
  },
  {
    number: '3',
    title: 'Weather Resistance',
    body: [
      "Mother Nature can be unpredictable, but with a stretch tent, you can rest assured that your event will go off without a hitch, regardless of the weather.",
      "Stretch tents are made from high-quality, weather-resistant materials that offer protection from the elements, including rain, wind, and even harsh sunlight.",
    ],
    icon: 'ri-cloud-line',
  },
  {
    number: '4',
    title: 'Flexible Sizing Options',
    body: [
      "One of the key advantages of event stretch tents is their ability to cater to events of all sizes.",
      "Whether you're planning an intimate gathering or a large-scale celebration, stretch tents can be easily adjusted to fit your needs.",
    ],
    icon: 'ri-expand-left-right-line',
  },
  {
    number: '5',
    title: 'Ease of Installation and Dismantling',
    body: [
      "Planning an event is already a time-consuming process, so the last thing you need is a complicated tent setup.",
      "Stretch tents are known for their ease of installation and dismantling, saving you time and stress. The flexible nature of stretch tents allows them to be set up quickly, even in challenging locations.",
    ],
    icon: 'ri-tools-line',
  },
  {
    number: '6',
    title: 'Cost-Effective Solution',
    body: [
      "Event planning often comes with budget constraints, and finding ways to save money without compromising on quality is essential. These tents offer a cost-effective solution compared to traditional event tents.",
      "Their flexibility in design and layout means you can achieve the look and feel you want without the need for additional structures or decorations.",
    ],
    icon: 'ri-money-dollar-circle-line',
  },
  {
    number: '7',
    title: 'Customizable to Your Needs',
    body: [
      "No two events are the same, and your tent should reflect the unique nature of your gathering. Event tents are highly customizable, allowing you to create a space that aligns with your vision.",
      "Whether you need specific lighting arrangements, custom branding, or unique seating configurations, stretch tents can be tailored to meet your requirements.",
    ],
    icon: 'ri-palette-line',
  },
  {
    number: '8',
    title: 'Sustainability and Eco-Friendliness',
    body: [
      "As environmental awareness grows, more event planners are seeking sustainable options for their events. Stretch tents are an eco-friendly choice due to their reusable nature and minimal environmental impact.",
      "Unlike disposable event materials, tents can be used multiple times, reducing waste and promoting sustainability.",
    ],
    icon: 'ri-leaf-line',
  },
  {
    number: '9',
    title: 'Enhanced Guest Experience',
    body: [
      "The comfort and enjoyment of your guests are paramount to the success of any event. Stretch tents provide a comfortable and inviting environment that encourages guests to relax and enjoy the occasion.",
      "The open design of event tents allows for excellent airflow, keeping the space cool and pleasant, even in warmer weather.",
    ],
    icon: 'ri-emotion-happy-line',
  },
  {
    number: '10',
    title: 'A Proven Track Record',
    body: [
      "Choosing the right tent provider is just as important as choosing the right tent. With years of experience in the event industry, Pop Pro Tents has a proven track record of delivering high-quality tents and exceptional customer service.",
      "We have worked with a wide range of clients, from private individuals to large corporations, providing stretch tents for events of all sizes and types.",
      "Our commitment to excellence has made us a trusted name in the industry. When you choose Pop Pro Tents, you're not just getting a tent; you're getting a partner dedicated to making your event a success.",
    ],
    icon: 'ri-award-line',
  },
];

export default function ArticleBody() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* Hero image */}
      <div className="rounded-2xl overflow-hidden mb-10 w-full h-72 md:h-96 bg-gray-100">
        <img
          src="https://popprotents.com/wp-content/uploads/2024/08/20230307-1-1024x683.png"
          alt="Stretch tent at event"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Intro */}
      <Paragraph>
        Planning an event, whether it&apos;s a wedding, corporate gathering, or festival, demands meticulous attention to detail. One of the most critical aspects is choosing the right tent. The choice of tent can significantly impact the overall vibe, functionality, and success of your event.
      </Paragraph>
      <Paragraph>
        Among the myriad of options available, stretch tents stand out as a versatile and stylish choice.
      </Paragraph>
      <Paragraph>
        Here are ten compelling reasons why a stretch tent from Pop Pro Tents should be at the top of your list for your next event.
      </Paragraph>

      {/* Reasons 1–3 */}
      {reasons.slice(0, 3).map((r) => (
        <div key={r.number}>
          <SectionHeading number={r.number}>{r.title}</SectionHeading>
          {r.body.map((p, i) => <Paragraph key={i}>{p}</Paragraph>)}
        </div>
      ))}

      {/* Inline image after reason 3 */}
      <div className="rounded-2xl overflow-hidden my-10 w-full h-64 md:h-80 bg-gray-100">
        <img
          src="https://popprotents.com/wp-content/uploads/2024/09/Stretch-tent.png"
          alt="Stretch tent outdoor event"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Reasons 4–10 */}
      {reasons.slice(3).map((r) => (
        <div key={r.number}>
          <SectionHeading number={r.number}>{r.title}</SectionHeading>
          {r.body.map((p, i) => <Paragraph key={i}>{p}</Paragraph>)}
        </div>
      ))}

      {/* Quick-scan cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-12 mb-4">
        {reasons.map((r) => (
          <div key={r.number} className="bg-gray-50 rounded-2xl p-4 flex flex-col items-center text-center gap-2">
            <div className="w-9 h-9 flex items-center justify-center bg-teal-50 rounded-xl">
              <i className={`${r.icon} text-teal-500 text-lg`}></i>
            </div>
            <p className="text-gray-800 text-xs font-semibold leading-snug">{r.title}</p>
          </div>
        ))}
      </div>

      {/* Conclusion */}
      <SectionHeading>Conclusion</SectionHeading>
      <Paragraph>
        When it comes to event planning, the right tent can make all the difference. Stretch tents offer a unique combination of versatility, style, and practicality that makes them an ideal choice for any event. From their customizable designs to their weather resistance and ease of installation, stretch tents provide a reliable and attractive solution for creating the perfect event space.
      </Paragraph>
      <Paragraph>
        At Pop Pro Tents, we are proud to offer top-quality stretch tents that cater to a wide range of events. Whether you&apos;re planning an intimate gathering or a large-scale celebration, our quality tents provide the flexibility and style you need to create a memorable event.
      </Paragraph>
      <Paragraph>
        So, why settle for anything less? Choose a stretch tent from Pop Pro Tents for your next event and experience the difference for yourself.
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
          to="/products/custom-stretch-tents"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-tent-line"></i>
          Our Tent Range
        </Link>
        <Link
          to="/blog/stretch-tent-rentals-guide-tips-considerations"
          className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className="ri-book-open-line"></i>
          Rental Guide
        </Link>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-100">
        <span className="text-xs text-gray-400 mr-1 self-center">Tags:</span>
        {['Stretch Tents', 'Event Planning', 'Tent Rental', 'Outdoor Events', 'Wedding Tent', 'Festival Tent'].map((tag) => (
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
