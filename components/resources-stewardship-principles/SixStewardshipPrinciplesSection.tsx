import Link from "next/link";

const stewardshipPrinciples = [
  {
    number: "01",
    title: "Enterprise responsibility",
    description:
      "Ownership stewardship emphasizes strategic oversight, clear reporting and board discipline. The day-to-day management of an operating business remains with its own board and executive team.",
    linkLabel: "Explore Enterprise stewardship →",
    href: "/mcleod-family-office#enterprise",
  },
  {
    number: "02",
    title: "Patient capital",
    description:
      "Family capital is considered over a long horizon, with deliberate attention to liquidity, concentration, downside resilience and risk across cycles.",
    linkLabel: "Explore Capital stewardship →",
    href: "/mcleod-family-office#capital",
  },
  {
    number: "03",
    title: "Clarity of authority",
    description:
      "Material decisions are approached through defined mandates, documented decision rights, reserved matters and accountable delegation rather than informal inference.",
    linkLabel: "Review Decision rights →",
    href: "/governance/institutional-oversight#decision-rights",
  },
  {
    number: "04",
    title: "Continuity by preparation",
    description:
      "Succession, transfer of responsibility, institutional memory and preparedness are treated as continuing disciplines rather than last-minute tasks.",
    linkLabel: "Explore Continuity →",
    href: "/mcleod-family-office#continuity",
  },
  {
    number: "05",
    title: "Risk and resilience",
    description:
      "Stewardship considers financial, operational, legal, cyber, fraud, reputational and continuity risks alongside long-term opportunity.",
  },
  {
    number: "06",
    title: "Separation of purpose",
    description:
      "Distinct activities are organized through purpose-appropriate structures, with professional expertise and independent challenge used where necessary.",
  },
];

export function SixStewardshipPrinciplesSection() {
  return (
    <section
      id="six-stewardship-principles"
      aria-labelledby="six-stewardship-principles-title"
      className="scroll-mt-28"
    >
      <h2
        id="six-stewardship-principles-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Six Stewardship Principles
      </h2>

      <blockquote className="mt-6 max-w-[800px] border-l-2 border-[#D3A75A] pl-6">
        <p className="font-serif text-[20px] leading-[29px] text-te-papa-green italic">
          One public institution. Separate vehicles for separate purposes. The smallest public
          surface that the work actually requires.
        </p>
      </blockquote>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        Stewardship is exercised as a disciplined institutional practice rather than a commercial
        offering. The six principles below outline how responsibilities are framed across time
        without disclosing private family arrangements.
      </p>

      <ol className="max-w-[960px] pt-10">
        {stewardshipPrinciples.map((principle, index) => (
          <li
            key={principle.number}
            className={`flex items-start gap-6 border-b border-swirl pb-7 sm:gap-8 ${
              index === 0 ? "" : "pt-8"
            }`}
          >
            <span
              aria-hidden="true"
              className="shrink-0 font-serif text-[26px] leading-[31.2px] text-[#D3A75A]"
            >
              {principle.number}
            </span>
            <div className="min-w-0 max-w-[800px] flex-1">
              <h3 className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
                {principle.title}
              </h3>
              <p className="pt-2 pb-2.5 font-serif text-[17px] leading-[26.35px] text-dune">
                {principle.description}
              </p>
              {principle.href && principle.linkLabel && (
                <div className="pt-1">
                  <Link
                    href={principle.href}
                    className="inline-block font-serif text-base leading-[24.8px] text-te-papa-green underline-offset-4 transition-opacity hover:underline hover:opacity-80"
                  >
                    {principle.linkLabel}
                  </Link>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
