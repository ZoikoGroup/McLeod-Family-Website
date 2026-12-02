import Link from "next/link";

const signalLimitations = [
  {
    title: "Email authentication (SPF, DKIM, DMARC)",
    description:
      "Email authentication can help assess a sending domain, but does not establish that a specific request, invoice or bank-detail change was authorized.",
  },
  {
    title: "Logos, display names & caller ID",
    description:
      "A familiar sender name, professional letterhead, caller ID, QR code or social profile badge can be imitated or spoofed and does not prove authenticity.",
  },
  {
    title: "Single authoritative record",
    description: (
      <>
        Official domains, correspondence channels and callback instructions must be taken from the
        approved{" "}
        <Link
          href="/verification"
          className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          Verification Centre
        </Link>{" "}
        or an independently corroborated official record.
      </>
    ),
  },
];

export function TechnicalVisualSignalsSection() {
  return (
    <section
      id="technical-visual-signals"
      aria-labelledby="technical-visual-signals-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="technical-visual-signals-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        03. What Technical &amp; Visual Signals Do Not Prove
      </h2>

      <blockquote className="mt-6 max-w-[800px] border-l-2 border-[#D3A75A] pl-6">
        <p className="font-serif text-[20px] leading-[29px] text-te-papa-green italic">
          Email authentication, familiar branding, verified social badges, and caller ID may be
          helpful signals. None proves that a person or transaction instruction is authorized.
        </p>
      </blockquote>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        Attackers can imitate logos, spoof caller ID, compromise existing email threads or register
        lookalike domains. Treat appearance and technical indicators strictly as supporting
        context—never as approval to act.
      </p>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {signalLimitations.map((item) => (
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
