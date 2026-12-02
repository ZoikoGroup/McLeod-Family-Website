const categoryBoundaries = [
  {
    term: "Legal",
    detail:
      "Formal legal and institutional enquiries. Note that submitting a web form does not automatically constitute formal legal service of process.",
  },
  {
    term: "Banking",
    detail:
      "Institutional banking correspondence. This form never approves or validates new or changed payment instructions—use independent callback verification.",
  },
  {
    term: "Corporate & Governance",
    detail:
      "Entity-administration, corporate secretarial or board-level institutional enquiries. Private family or governance records are not disclosed to unverified senders.",
  },
  {
    term: "Professional & Administrative",
    detail:
      "Existing or prospective professional advisers and routine office administration. Does not imply public appointment booking or external client onboarding.",
  },
];

export function EnquiryCategoriesScopeSection() {
  return (
    <section
      id="enquiry-categories-scope"
      aria-labelledby="enquiry-categories-scope-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="enquiry-categories-scope-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Enquiry Categories &amp; Scope Boundaries
      </h2>

      <blockquote className="mt-6 max-w-[800px] border-l-2 border-[#D3A75A] pl-6">
        <p className="font-serif text-[20px] leading-[29px] text-te-papa-green italic">
          A controlled, low-friction enquiry route for legitimate counterparties—not an
          investment-sales funnel, general file drop, or authority-verification tool.
        </p>
      </blockquote>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        Select the category that best reflects your institutional matter:
      </p>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {categoryBoundaries.map((item) => (
          <div
            key={item.term}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {item.term}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
