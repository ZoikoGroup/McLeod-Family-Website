const warningSignScenarios = [
  {
    sign: "New or changed bank details / payment instructions",
    action:
      "Stop execution immediately. Independently confirm the exact change through a known official method obtained outside the message, and follow your organization’s bank-verification controls.",
  },
  {
    sign: "Password, MFA or recovery code request",
    action:
      "Do not disclose passwords, one-time codes or recovery secrets. Use trusted account or provider support channels rather than replying to the request.",
  },
  {
    sign: "Unexpected identity or financial document request",
    action:
      "Withhold sensitive documents until the recipient’s identity and a secure delivery channel have been independently established. Do not send private documents via open first-contact forms.",
  },
  {
    sign: "Similar-looking domain or altered reply-to",
    action:
      "Avoid clicking embedded links. Independently inspect the Office’s confirmed website and approved correspondence domains via the Verification Centre.",
  },
  {
    sign: "Social direct message or unverified advertisement",
    action:
      "Navigate from the canonical website to confirm whether a social profile is official, and never treat a social direct message as authorization for a payment or disclosure.",
  },
  {
    sign: "Unexpected invoice, link or attachment",
    action:
      "Do not open or execute while uncertain. Confirm through an independently sourced contact and follow your internal security escalation process.",
  },
  {
    sign: "Urgent demand or secrecy pressure",
    action:
      "Pause, preserve relevant details safely if appropriate, and confirm through a separate trusted source rather than complying with artificial urgency.",
  },
];

export function WarningSignsSection() {
  return (
    <section
      id="warning-signs"
      aria-labelledby="warning-signs-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="warning-signs-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        02. Common Warning Signs &amp; Safe Actions
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Use the scenario guide below to recognize impersonation patterns and choose the safest
        immediate response.
      </p>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {warningSignScenarios.map((item) => (
          <div
            key={item.sign}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {item.sign}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">{item.action}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
