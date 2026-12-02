import Link from "next/link";

const verificationRoutes = [
  {
    title: "Verify a Communication",
    description:
      "Step-by-step independent checking guide for assessing a received message or request.",
    linkLabel: "Verify a Communication →",
    href: "/verification",
  },
  {
    title: "Official Communication Channels",
    description:
      "Understand which public websites, domains and channels are officially governed.",
    linkLabel: "Official Communication Channels →",
    href: "/official-communication-channels",
  },
  {
    title: "Accessibility Statement",
    description:
      "Need assistance or an alternative accessible format? Review our accessibility support options.",
    linkLabel: "Accessibility Statement →",
    href: "/legal/accessibility-statement",
  },
];

export function SuspiciousCommunicationGuidanceSection() {
  return (
    <section
      id="checking-suspicious-communication"
      aria-labelledby="checking-suspicious-communication-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="checking-suspicious-communication-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Checking a Suspicious Communication?
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Do not use the general contact form to authenticate a suspicious email, validate a changed
        bank account, or upload incident evidence.
      </p>

      <div className="mt-6 max-w-[800px] border-l-2 border-te-papa-green bg-[rgba(214,209,198,0.28)] p-6">
        <p className="font-serif text-[17px] leading-[26.35px] text-dune">
          Independent verification required: If you received an unexpected request, payment change,
          or credential demand claiming to be from McLeod Family Office, stop and use our{" "}
          <Link
            href="/verification"
            className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Verify a Communication
          </Link>
          .
        </p>
      </div>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {verificationRoutes.map((route) => (
          <li key={route.title} className="border-t border-swirl pt-6">
            <h3 className="font-serif text-[18px] leading-[22.5px] text-te-papa-green">
              {route.title}
            </h3>
            <p className="pt-3 font-serif text-[17px] leading-[26.35px] text-dune">
              {route.description}
              <br />
              <Link
                href={route.href}
                className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                {route.linkLabel}
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
