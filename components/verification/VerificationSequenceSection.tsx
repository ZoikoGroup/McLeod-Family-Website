const verificationSteps = [
  {
    number: "01",
    title: "Pause the request",
    description:
      "Unexpected urgency, secrecy, payment changes, or demands for identity information increase risk. Stop engagement until you have verified the request independently.",
  },
  {
    number: "02",
    title: "Use a separately trusted source",
    description:
      "Locate the Office’s official records independently, using a source you already trust or authoritative records checked separately—never links, QR codes or phone numbers supplied only in the suspicious message.",
  },
  {
    number: "03",
    title: "Confirm identity and authority",
    description:
      "Contact the Office using an approved channel obtained separately from the request. Confirm both who is asking and whether they have authority for that specific instruction.",
  },
  {
    number: "04",
    title: "Decide only after proper approval",
    description:
      "Proceed only if independent verification and your existing approval controls are complete. If you cannot confirm, do not act.",
  },
];

export function VerificationSequenceSection() {
  return (
    <section
      id="verification-sequence"
      aria-labelledby="verification-sequence-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="verification-sequence-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        01. Four-Step Independent Verification Sequence
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Follow these four steps whenever an email, telephone call, document, social request or
        financial instruction claims to come from McLeod Family Office.
      </p>

      <ol className="max-w-[900px] pt-9">
        {verificationSteps.map((step, index) => (
          <li
            key={step.number}
            className={`flex items-start gap-6 border-b border-swirl pb-6 sm:gap-8 ${
              index === 0 ? "" : "pt-6"
            }`}
          >
            <span
              aria-hidden="true"
              className="w-[44px] shrink-0 font-serif text-[26px] leading-[31.2px] text-[#D3A75A]"
            >
              {step.number}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-[21px] leading-[26.25px] text-te-papa-green">
                {step.title}
              </h3>
              <p className="max-w-[800px] pt-2 font-serif text-[17px] leading-[26.35px] text-dune">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
