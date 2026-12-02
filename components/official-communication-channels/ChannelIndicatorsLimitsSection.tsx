const indicatorLimitations = [
  {
    title: "Email authentication (SPF, DKIM, DMARC)",
    description:
      "Helps assess sending-server alignment for a domain, but cannot confirm that a specific person or payment change is authorized.",
  },
  {
    title: "Social badges & direct messages",
    description:
      "Platform checkmarks, logos or follower counts do not authenticate private messages or authorize transfers and document disclosures.",
  },
  {
    title: "Caller ID & lookalike domains",
    description:
      "Caller ID can be spoofed and lookalike spellings can be misleading. Always compare exact characters and source contacts independently.",
  },
];

export function ChannelIndicatorsLimitsSection() {
  return (
    <section
      id="channel-indicators-limits"
      aria-labelledby="channel-indicators-limits-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="channel-indicators-limits-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        02. What Channel Indicators Cannot Prove
      </h2>

      <blockquote className="mt-6 max-w-[800px] border-l-2 border-[#D3A75A] pl-6">
        <p className="font-serif text-[20px] leading-[29px] text-te-papa-green italic">
          Technical authentication, verified badges and recognizable branding can support evaluation
          but do not establish that a particular individual, request, transfer or transaction is
          authorized.
        </p>
      </blockquote>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        Evaluate every unexpected request independently, even when surface indicators appear
        consistent with McLeod Family Office.
      </p>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {indicatorLimitations.map((item) => (
          <li key={item.title} className="border-t border-swirl pt-6">
            <h3 className="font-serif text-[18px] leading-[22.5px] text-te-papa-green">
              {item.title}
            </h3>
            <p className="pt-3 font-serif text-[17px] leading-[26.35px] text-dune">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
