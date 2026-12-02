import Link from "next/link";

const fallbackRoutes = [
  {
    title: "Verification Centre",
    description:
      "Authoritative master record for official domains, correspondence guidance and callback protocols.",
    linkLabel: "Open the Verification Centre →",
    href: "/verification",
  },
  {
    title: "Verify a Communication",
    description:
      "Step-by-step independent checking guide for assessing a received message or request.",
    linkLabel: "Verify a Communication →",
    href: "/verification#verification-sequence",
  },
  {
    title: "Contact the Office",
    description: "Official route for legitimate non-sensitive institutional enquiries.",
    linkLabel: "Contact the Office →",
    href: "/contact",
  },
];

export function ChangedDetailsFallbackSection() {
  return (
    <section
      id="changed-details-fallback"
      aria-labelledby="changed-details-fallback-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="changed-details-fallback-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        04. Changed Details, Suspected Impersonation &amp; Fallback
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        New or changed bank details and payment instructions require independent verification and a
        separate authorized approval process. This channel directory is never a payment clearance
        page.
      </p>

      <div className="mt-6 max-w-[800px] border-l-2 border-te-papa-green bg-[rgba(214,209,198,0.28)] p-6">
        <p className="font-serif text-[17px] leading-[26.35px] text-dune">
          If channel details are temporarily unavailable: Do not rely on message-supplied contact
          information or guessed endpoints. Pause any sensitive action and use independently
          established trusted records.
        </p>
      </div>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {fallbackRoutes.map((route) => (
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
