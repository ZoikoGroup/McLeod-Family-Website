import Link from "next/link";

const authoritativeChannels = [
  {
    term: "Verification Centre",
    description:
      "The single authoritative public record for official domains, correspondence guidance and payment-instruction protocols.",
    linkLabel: "Open the Verification Centre →",
    href: "/verification",
  },
  {
    term: "Contact the Office",
    description:
      "For legitimate legal, banking, corporate, governance or administrative enquiries only—without sending confidential files in an initial message.",
    linkLabel: "Contact the Office →",
    href: "/contact",
  },
];

export function AuthoritativeRecordsSection() {
  return (
    <section
      id="authoritative-records"
      aria-labelledby="authoritative-records-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="authoritative-records-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        06. Authoritative Records &amp; Official Channels
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        This guide explains how to verify communications safely. For the Office’s current confirmed
        website domains, correspondence records and approved verification arrangements, always refer
        directly to the{" "}
        <Link
          href="/verification"
          className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          Verification Centre
        </Link>
        .
      </p>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {authoritativeChannels.map((channel) => (
          <div
            key={channel.term}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {channel.term}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">
              {channel.description}{" "}
              <Link
                href={channel.href}
                className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                {channel.linkLabel}
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
