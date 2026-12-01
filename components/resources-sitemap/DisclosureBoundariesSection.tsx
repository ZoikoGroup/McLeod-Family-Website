const excludedCategories = [
  {
    term: "Private family & holdings",
    description:
      "Family member biographies, private residences, personal contact details, asset values, holdings or confidential corporate structures are never listed.",
  },
  {
    term: "Internal & unlaunched routes",
    description:
      "Administrative interfaces, authentication portals, staging previews, draft pages and retired URLs are excluded by default.",
  },
  {
    term: "Conditional services",
    description:
      "Operational tools such as Cookie Preferences or suspicious-activity reporting appear only when verified, staffed and live.",
  },
];

export function DisclosureBoundariesSection() {
  return (
    <section
      id="disclosure-boundaries"
      aria-labelledby="disclosure-boundaries-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="disclosure-boundaries-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Public Disclosure &amp; Privacy Boundaries
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Our public route registry operates on an explicit allowlist rather than automated route
        introspection. Categories that remain strictly excluded from public sitemaps include:
      </p>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {excludedCategories.map((item) => (
          <div
            key={item.term}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {item.term}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
