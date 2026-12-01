import Link from "next/link";

type SitemapItem = {
  label: string;
  href: string;
  current?: boolean;
};

type SitemapCategory = {
  title: string;
  items: SitemapItem[];
};

const directoryCategories: SitemapCategory[] = [
  {
    title: "The Office",
    items: [
      { label: "Home", href: "/" },
      { label: "About the Office", href: "/about-the-office" },
      { label: "Mandate", href: "/about-the-office#mandate" },
      { label: "Entity of Record", href: "/about-the-office#entity-of-record" },
      { label: "Contact the Office", href: "/contact" },
    ],
  },
  {
    title: "Stewardship",
    items: [
      { label: "Enterprise", href: "/mcleod-family-office#enterprise" },
      { label: "Capital", href: "/mcleod-family-office#capital" },
      { label: "Continuity", href: "/mcleod-family-office#continuity" },
    ],
  },
  {
    title: "Governance",
    items: [
      { label: "Governance principles", href: "/governance/our-governance-principles" },
      { label: "Decision rights", href: "/governance/institutional-oversight#decision-rights" },
      { label: "Confidentiality", href: "/governance/confidentiality-and-integrity" },
    ],
  },
  {
    title: "Verification",
    items: [
      { label: "Verification Centre", href: "/verification" },
      { label: "Official domains", href: "/verification/official-domains" },
      { label: "Security guidance", href: "/verification/payment-instructions-security" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Institutional Overview", href: "/the-office/about" },
      { label: "Stewardship Principles", href: "/resources/stewardship-principles" },
      { label: "Verification Guidance", href: "/resources/verification-guidance" },
      { label: "Legal Notices", href: "/legal" },
      { label: "Sitemap", href: "/resources/sitemap", current: true },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Legal Notices", href: "/legal" },
      { label: "Privacy Notice", href: "/legal/privacy-notice" },
      { label: "Website Terms", href: "/legal/website-terms" },
      { label: "Cookie Notice", href: "/legal/cookie-notice" },
      { label: "Cookie Preferences", href: "/legal/cookie-preferences" },
      { label: "Accessibility Statement", href: "/legal/accessibility-statement" },
    ],
  },
];

export function PublicDirectorySection() {
  return (
    <section id="public-directory" aria-labelledby="public-directory-title">
      <h2
        id="public-directory-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Public Website Directory
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        All links below are organized by institutional function and generated from our governed
        public route registry.
      </p>

      <div className="grid max-w-[1000px] grid-cols-1 gap-x-16 gap-y-12 pt-10 md:grid-cols-2">
        {directoryCategories.map((category) => (
          <div key={category.title} className="border-t border-swirl pt-6">
            <h3 className="font-serif text-[26px] leading-[28.6px] text-te-papa-green">
              {category.title}
            </h3>
            <ul className="pt-5">
              {category.items.map((item, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === category.items.length - 1;
                return (
                  <li
                    key={`${category.title}-${item.label}`}
                    className={`${isFirst ? "" : "pt-3.5"} ${
                      isLast ? "" : "border-b border-swirl/55 pb-3.5"
                    }`}
                  >
                    {item.current ? (
                      <div className="flex flex-wrap items-baseline gap-3.5">
                        <Link
                          href={item.href}
                          aria-current="page"
                          className="inline-block border-b border-te-papa-green pb-1 font-serif text-[18px] leading-[22.5px] text-te-papa-green"
                        >
                          {item.label}
                        </Link>
                        <span className="font-serif text-[13px] leading-[20.15px] tracking-[0.05em] text-te-papa-green uppercase">
                          Current page
                        </span>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-block py-1 font-serif text-[18px] leading-[22.5px] text-dune underline-offset-4 transition-colors hover:text-te-papa-green hover:underline"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 max-w-[800px] border-l-2 border-te-papa-green bg-swirl/28 p-6">
        <p className="font-serif text-[17px] leading-[26.35px] text-dune">
          Scope note: Only public website destinations are listed. Where “Legal Notices” appears
          under both Resources and Legal, both links resolve to the same single canonical Legal
          Notices page.
        </p>
      </div>
    </section>
  );
}
