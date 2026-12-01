const publicBoundaries = [
  {
    term: "Operating-company independence",
    description:
      "The Office supports ownership-level oversight within its mandate; it does not claim direct day-to-day management of operating businesses or automatic signing authority for every related entity.",
  },
  {
    term: "Capital without solicitation",
    description:
      "Discussions of long-horizon capital discipline describe internal family stewardship only—never investment advice, performance targets, asset allocations or public offerings.",
  },
  {
    term: "Confidentiality & minimal disclosure",
    description:
      "Sensitive information is handled on a need-to-know basis with identified counterparties through established channels. Private family identities, holdings and succession plans are not published.",
  },
];

export function InstitutionalBoundariesSection() {
  return (
    <section
      id="institutional-coordination-boundaries"
      aria-labelledby="institutional-coordination-boundaries-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="institutional-coordination-boundaries-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Institutional Coordination &amp; Public Boundaries
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Clear boundaries keep accountability visible to counterparties, advisers and
        operating-company leaders while preserving family privacy.
      </p>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {publicBoundaries.map((item) => (
          <div
            key={item.term}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,645.34px)] md:gap-8"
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
