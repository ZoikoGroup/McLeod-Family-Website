import Link from "next/link";

const requestCategories = [
  {
    category: "New or changed payment instructions",
    guidance:
      "Treat every new or changed bank account or payment instruction as high-risk. Independently verify through a separately obtained callback route and follow your organization’s documented financial approval controls. A genuine email alone is not authorization.",
  },
  {
    category: "Credentials or identity requests",
    guidance:
      "Never share passwords, MFA codes, recovery codes, banking credentials, or identity documents in response to an unverified request. This page does not collect secrets or identity uploads.",
  },
  {
    category: "Document or confidential data requests",
    guidance:
      "Withhold confidential records until the counterparty’s identity, mandate and a secure exchange channel have been independently established.",
  },
  {
    category: "Ordinary institutional enquiries",
    guidance: (
      <>
        For a routine professional introduction or legitimate non-sensitive enquiry, use{" "}
        <Link
          href="/contact"
          className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          Contact the Office
        </Link>
        . Sending an ordinary enquiry does not validate a previous instruction.
      </>
    ),
  },
  {
    category: "Unknown sender or unsure",
    guidance:
      "If you cannot independently confirm the sender or the specific request, stop engaging and do not proceed. Never improvise or rely on details contained inside the disputed message.",
  },
];

export function RequestCategoryGuidanceSection() {
  return (
    <section
      id="request-category-guidance"
      aria-labelledby="request-category-guidance-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="request-category-guidance-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        02. Guidance by Request Category
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Apply the specific boundary below based on the nature of the communication you are checking.
      </p>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {requestCategories.map((item) => (
          <div
            key={item.category}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {item.category}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">{item.guidance}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
