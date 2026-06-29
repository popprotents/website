import { useRef, useEffect } from 'react';

const logos = [
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/63bd99051ce5782e79d23277_Roo-Logo-01-1.png',
    alt: 'Roo Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/634d634855ed6cc2f3595df8_Format-Logo-1.png',
    alt: 'Format Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/cwrerwecwrec-1.png',
    alt: 'Client Logo',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/EFLogo_1x1-1-475x374-1.png',
    alt: 'EF Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/firefly-festival-1.png',
    alt: 'Firefly Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/forbidden-kingdom-festival-2-1.png',
    alt: 'Forbidden Kingdom Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/logo-bigger-1.png',
    alt: 'Client Logo',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/LostLands2023Logo_1000px_WithoutGlow-1.png',
    alt: 'Lost Lands Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/okeechobee-202-1.png',
    alt: 'Okeechobee Festival',
  },
  {
    src: 'https://popprotents.com/wp-content/uploads/2023/10/Vector.png',
    alt: 'Client Logo',
  },
];

// Duplicate for seamless infinite scroll
const allLogos = [...logos, ...logos];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const posRef = useRef<number>(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.5; // px per frame

    const animate = () => {
      posRef.current += speed;
      const halfWidth = track.scrollWidth / 2;
      if (posRef.current >= halfWidth) {
        posRef.current = 0;
      }
      track.style.transform = `translateX(-${posRef.current}px)`;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    const pause = () => cancelAnimationFrame(animRef.current);
    const resume = () => { animRef.current = requestAnimationFrame(animate); };

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);

    return () => {
      cancelAnimationFrame(animRef.current);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
    };
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-3">Trusted By</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Our Happy Clients
          </h2>
          <p className="text-gray-400 text-base">
            Proud to work with some of the world&apos;s best events &amp; festivals
          </p>
        </div>
      </div>

      {/* Full-width scrolling strip */}
      <div className="overflow-hidden w-full">
        <div
          ref={trackRef}
          className="flex items-center gap-16 w-max"
          style={{ willChange: 'transform' }}
        >
          {allLogos.map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center flex-shrink-0"
              style={{ width: '160px', height: '72px' }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-full max-w-full object-contain"
                style={{ filter: 'grayscale(100%)', opacity: 0.55, transition: 'filter 0.3s, opacity 0.3s' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0%)';
                  (e.currentTarget as HTMLImageElement).style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(100%)';
                  (e.currentTarget as HTMLImageElement).style.opacity = '0.55';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
