import Image from "next/image";

const brands = [
  { src: "/logo_carousel/logo-1.webp", alt: "Brand 1" },
  { src: "/logo_carousel/logo-2.webp", alt: "Brand 2" },
  { src: "/logo_carousel/logo-3.webp", alt: "Brand 3" },
  { src: "/logo_carousel/logo-4.webp", alt: "Brand 4" },
];

// Repeated so one group is wider than the screen
const group = [...brands, ...brands, ...brands];

export default function BrandMarquee() {
  return (
    <div className="overflow-hidden mask-x-from-85%">
      <div className="flex w-max animate-marquee hover:paused motion-reduce:animate-none">
        {/* Two identical groups make the loop seamless */}
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-12 pr-12"
          >
            {group.map((brand, index) => (
              <li key={index} className="shrink-0">
                <Image
                  src={brand.src}
                  alt={index < brands.length ? brand.alt : ""}
                  width={140}
                  height={32}
                  loading="eager"
                  className="h-8 w-auto"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
