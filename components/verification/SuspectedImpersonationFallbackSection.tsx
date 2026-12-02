const impersonationGuidance = [
  {
    title: "Preserve evidence safely",
    description:
      "If you suspect impersonation, stop engaging and preserve relevant evidence safely. Do not forward confidential documents or paste sensitive messages into public website forms.",
  },
  {
    title: "If funds were already sent",
    description:
      "If money has been transferred or an account may be compromised, contact your financial institution or service provider promptly using a separately trusted channel. This website cannot reverse transfers or guarantee recovery.",
  },
  {
    title: "Reporting availability",
    description:
      "An official reporting channel is surfaced only when its operational availability, staffing and privacy controls have been independently confirmed. A website submission does not replace formal law-enforcement or regulatory reporting where applicable.",
  },
];

export function SuspectedImpersonationFallbackSection() {
  return (
    <section
      id="suspected-impersonation"
      aria-labelledby="suspected-impersonation-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="suspected-impersonation-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        04. Suspected Impersonation &amp; Safe Fallback
      </h2>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {impersonationGuidance.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {item.title}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 max-w-[800px] border-l-2 border-te-papa-green bg-[rgba(214,209,198,0.28)] p-6">
        <p className="font-serif text-[17px] leading-[26.35px] text-dune">
          If official records are temporarily unavailable: Do not treat the communication as
          verified. Use a separately established trusted contact route and do not rely on details
          supplied in the original message.
        </p>
      </div>
    </section>
  );
}
