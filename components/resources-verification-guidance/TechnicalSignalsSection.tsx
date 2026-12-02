const technicalSignals = [
  {
    signal: "Matching visible display name",
    canSupport: "Recognizability only.",
    cannotEstablish:
      "The real sender, exact domain, corporate authority or validity of instructions.",
  },
  {
    signal: "SPF / DKIM / DMARC results",
    canSupport:
      "Useful email-domain authentication and handling signals when correctly interpreted.",
    cannotEstablish:
      "That an invoice, account change or data request is authorized by the Office.",
  },
  {
    signal: "HTTPS and lock symbol",
    canSupport: "The connection is encrypted to the visited host.",
    cannotEstablish: "That the site belongs to McLeod Family Office or its content is trustworthy.",
  },
  {
    signal: "Official social channel linked from website",
    canSupport: "Evidence a profile is recognized by the governed site.",
    cannotEstablish: "Authority for transfer instructions or confidential data disclosure.",
  },
  {
    signal: "Legal/entity listing on an official registry",
    canSupport: "Externally checkable corporate particulars when records match.",
    cannotEstablish: "Authority of a particular sender, agent or individual transaction.",
  },
  {
    signal: "Independent callback via official contact",
    canSupport: "A critical part of confirming legitimacy of a specific high-risk request.",
    cannotEstablish:
      "Absolute protection against all fraud; internal dual-control checks still matter.",
  },
];

const headerCell =
  "px-5 py-4 text-left align-top font-serif text-[15px] leading-[23.25px] font-normal tracking-[0.04em] text-te-papa-green uppercase";
const bodyCell = "px-5 py-4 align-top font-serif text-base leading-[24.8px] font-normal text-dune";

export function TechnicalSignalsSection() {
  return (
    <section
      id="technical-signals"
      aria-labelledby="technical-signals-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="technical-signals-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        03. What Technical Signals Can—and Cannot—Prove
      </h2>

      <blockquote className="mt-6 max-w-[800px] border-l-2 border-[#D3A75A] pl-6">
        <p className="font-serif text-[20px] leading-[29px] text-te-papa-green italic">
          SPF, DKIM and DMARC may help assess sending-domain authentication, but even an
          authenticated email does not prove that a requested transaction is authorized.
        </p>
      </blockquote>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        Technical indicators and visual cues provide limited context. Distinguish clearly between
        claimed appearance, technical signals and genuine authorization.
      </p>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="technical-signals-table-caption"
        className="mt-8 max-w-[1000px] overflow-x-auto"
      >
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption id="technical-signals-table-caption" className="sr-only">
            Comparison of technical and visual verification signals, what they can support, and what
            they cannot establish
          </caption>
          <thead className="bg-swirl/22">
            <tr className="border-y border-swirl">
              <th scope="col" className={`${headerCell} w-[235px]`}>
                Signal
              </th>
              <th scope="col" className={`${headerCell} w-[400px]`}>
                What It Can Support
              </th>
              <th scope="col" className={`${headerCell} w-[365px]`}>
                What It Cannot Establish
              </th>
            </tr>
          </thead>
          <tbody>
            {technicalSignals.map((row) => (
              <tr key={row.signal} className="border-b border-swirl">
                <th scope="row" className={`${bodyCell} w-[235px] text-left`}>
                  {row.signal}
                </th>
                <td className={`${bodyCell} w-[400px]`}>{row.canSupport}</td>
                <td className={`${bodyCell} w-[365px]`}>{row.cannotEstablish}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
