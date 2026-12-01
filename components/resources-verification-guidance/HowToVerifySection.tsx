const verificationSteps = [
  {
    number: "01",
    title: "Pause before action",
    description:
      "Avoid clicking links, opening unexpected attachments, replying to the disputed thread or executing payment changes while uncertain.",
  },
  {
    number: "02",
    title: "Source official details independently",
    description:
      "Navigate to the Office’s confirmed website or separately verified public record without using links, QR codes or phone numbers supplied in the message.",
  },
  {
    number: "03",
    title: "Verify authority separately",
    description:
      "Confirm the specific instruction—particularly any new or changed payment details or confidential data requests—through an independently obtained official channel. Visual similarity or email authentication does not replace this step.",
  },
];

export function HowToVerifySection() {
  return (
    <section
      id="how-to-verify"
      aria-labelledby="how-to-verify-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="how-to-verify-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        01. How to Verify: Three Essential Steps
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Follow this sequence whenever an email, website, social profile, telephone call or document
        purports to represent McLeod Family Office.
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
