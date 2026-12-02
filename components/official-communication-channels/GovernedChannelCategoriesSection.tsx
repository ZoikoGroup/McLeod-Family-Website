import Link from "next/link";

const channelCategories = [
  {
    category: "01. Official Website",
    sourceAndScope:
      "Canonical HTTPS domain published solely from the Security-approved Verification Centre record.",
    safeUse:
      "Navigate directly via a trusted bookmark or independent record—never via links inside a suspicious message.",
  },
  {
    category: "02. Correspondence Domains",
    sourceAndScope:
      "Approved email-sending domains maintained in the live Verification Centre inventory.",
    safeUse:
      "A matching sending domain or SPF/DKIM/DMARC result is a technical signal only, not approval of a request.",
  },
  {
    category: "03. Independent Callback",
    sourceAndScope:
      "Published only when an official telephone number and staffed callback protocol are operationally approved.",
    safeUse:
      "Always use a separately obtained trusted number and internal dual-control approvals. Never call a number supplied inside a suspicious message.",
  },
  {
    category: "04. Institutional Enquiries",
    sourceAndScope: (
      <>
        <Link
          href="/contact"
          className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          Contact the Office
        </Link>{" "}
        — for legitimate legal, banking, corporate, governance or administrative enquiries.
      </>
    ),
    safeUse:
      "Suitable for non-sensitive initial enquiries only. Do not send confidential documents, credentials or bank details at first contact.",
  },
  {
    category: "05. Official Social Profiles",
    sourceAndScope:
      "Bidirectionally verified LinkedIn or X profiles only when officially owned and approved.",
    safeUse:
      "Public publishing channels only. A direct message or verified platform badge is never authorization for a payment or disclosure.",
  },
];

const headerCell =
  "px-5 py-[18px] text-left align-top font-serif text-[15px] leading-[23.25px] font-normal tracking-[0.04em] text-te-papa-green uppercase";
const bodyCell =
  "px-5 py-[18px] align-top font-serif text-base leading-[24.8px] font-normal text-dune";

export function GovernedChannelCategoriesSection() {
  return (
    <section
      id="governed-public-channel-categories"
      aria-labelledby="governed-public-channel-categories-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="governed-public-channel-categories-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        01. Governed Public Channel Categories
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Only independently validated, approved and active records from the authoritative Verification
        Centre registry are published here. Unverified, expired or retired details are suppressed.
      </p>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="governed-channel-categories-table-caption"
        className="mt-8 max-w-[1000px] overflow-x-auto"
      >
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption id="governed-channel-categories-table-caption" className="sr-only">
            Governed public communication channel categories, their governed source and scope, and
            how to use them safely
          </caption>
          <thead className="bg-swirl/22">
            <tr className="border-y border-swirl">
              <th scope="col" className={`${headerCell} w-[146px]`}>
                Channel Category
              </th>
              <th scope="col" className={`${headerCell} w-[372px]`}>
                Governed Source &amp; Scope
              </th>
              <th scope="col" className={`${headerCell} w-[482px]`}>
                How to Use Safely
              </th>
            </tr>
          </thead>
          <tbody>
            {channelCategories.map((row) => (
              <tr key={row.category} className="border-b border-swirl">
                <th scope="row" className={`${bodyCell} w-[146px] text-left`}>
                  {row.category}
                </th>
                <td className={`${bodyCell} w-[372px]`}>{row.sourceAndScope}</td>
                <td className={`${bodyCell} w-[482px]`}>{row.safeUse}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
