import Link from "next/link";

const relatedTopics = [
  {
    title: "Enterprise",
    description: "Long-term ownership oversight and board discipline.",
    linkLabel: "Read Enterprise →",
    href: "/mcleod-family-office#enterprise",
  },
  {
    title: "Capital",
    description: "Allocation, liquidity and long-horizon risk discipline.",
    linkLabel: "Read Capital →",
    href: "/mcleod-family-office#capital",
  },
  {
    title: "Continuity",
    description: "Succession and prepared transfer of responsibility.",
    linkLabel: "Read Continuity →",
    href: "/mcleod-family-office#continuity",
  },
  {
    title: "Governance",
    description: "Principles, decision rights and confidentiality boundaries.",
    linkLabel: "Read Governance →",
    href: "/governance/our-governance-principles",
  },
];

export function VerifyBeforeYouActSection() {
  return (
    <section
      id="verify-before-you-act"
      aria-labelledby="verify-before-you-act-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="verify-before-you-act-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Verify Before You Act
      </h2>

      <div className="mt-6 max-w-[800px] border-l-2 border-te-papa-green bg-swirl/28 p-6">
        <p className="font-serif text-[17px] leading-[26.35px] text-dune">
          Independent verification rule: New or changed bank details, payment instructions and
          other sensitive transaction directions should be independently confirmed using an official
          contact route obtained separately from the message. Email authentication alone is not proof
          that an instruction is authorized.
        </p>
      </div>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        For corporate, legal, banking, governance, professional and administrative matters, contact
        the Office through its official channel. Do not send confidential, financial or identity
        information until a secure channel has been established.
      </p>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {relatedTopics.map((topic) => (
          <li key={topic.title} className="border-t border-swirl pt-6">
            <h3 className="font-serif text-[18px] leading-[22.5px] text-te-papa-green">
              {topic.title}
            </h3>
            <p className="pt-3 font-serif text-[17px] leading-[26.35px] text-dune">
              {topic.description}
            </p>
            <div className="pt-1">
              <Link
                href={topic.href}
                className="inline-block font-serif text-[17px] leading-[26.35px] text-te-papa-green underline-offset-4 transition-opacity hover:underline hover:opacity-80"
              >
                {topic.linkLabel}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
