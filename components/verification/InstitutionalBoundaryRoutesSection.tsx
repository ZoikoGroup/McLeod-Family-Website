import Link from "next/link";

const officialRoutes = [
  {
    title: "Verification Centre",
    description:
      "Authoritative source for official domains, correspondence records and callback protocols.",
    linkLabel: "Open the Verification Centre →",
    href: "#verification-sequence",
  },
  {
    title: "Verification Guidance",
    description:
      "Educational guide to recognizing impersonation patterns and protecting sensitive instructions.",
    linkLabel: "Read Verification Guidance →",
    href: "/resources/verification-guidance",
  },
  {
    title: "Contact the Office",
    description: "For legitimate non-sensitive institutional enquiries only—not a verification verdict.",
    linkLabel: "Contact the Office →",
    href: "/contact",
  },
];

export function InstitutionalBoundaryRoutesSection() {
  return (
    <section
      id="institutional-boundary-routes"
      aria-labelledby="institutional-boundary-routes-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="institutional-boundary-routes-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        05. Institutional Boundary &amp; Related Official Routes
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        McLeod Family Office serves one family. It does not solicit third-party investment capital,
        manage external client assets, or offer investment products to the public.
      </p>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {officialRoutes.map((route) => (
          <li key={route.title} className="border-t border-swirl pt-6">
            <h3 className="font-serif text-[18px] leading-[22.5px] text-te-papa-green">
              {route.title}
            </h3>
            <p className="pt-3 font-serif text-[17px] leading-[26.35px] text-dune">
              {route.description}
              <br />
              <Link
                href={route.href}
                className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                {route.linkLabel}
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
