import Image from "next/image";

interface RiskRow {
  situation: string;
  action: string;
}

const IMMEDIATE_RISK_ROWS: RiskRow[] = [
  {
    situation: "Money already transferred",
    action:
      "Contact your bank or payment provider immediately using a number you already trust. This website cannot authorize, stop, or reverse transfers.",
  },
  {
    situation: "Payment or bank detail change",
    action:
      "Do not transfer funds or update payment records based on the message. Independently contact your bank and the relevant counterparty using previously established details.",
  },
  {
    situation: "Password or MFA code disclosed",
    action:
      "Secure the affected account immediately through its known official service, change credentials and revoke active sessions where possible. Never enter passwords or codes on this page.",
  },
  {
    situation: "Personal information disclosed",
    action:
      "Contact affected institutions through their genuine channels and follow appropriate local identity-protection guidance.",
  },
  {
    situation: "Immediate physical danger",
    action:
      "Contact your local emergency services immediately. This website is not an emergency service.",
  },
];

export default function ImmediateRiskProtectFundsSection() {
  return (
    <section
      id="immediate-risk-protect-funds"
      aria-label="01. Immediate Risk: Protect Funds & Accounts First"
      className="w-full bg-[#f4f1ea] px-6 py-16 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Top Warning Banner */}
        <div className="mb-12 max-w-[880px] bg-[#66262d] px-6 py-5 text-[#f4f1ea]">
          <p className="font-serif text-[13px] leading-[19px] tracking-[0.06em] uppercase text-[#d3a75a] mb-1.5">
            STOP BEFORE ACTING
          </p>
          <p className="font-serif text-[14px] leading-[21px] text-[#f4f1ea]/95">
            Do not reply, open attachments, click unfamiliar links, share
            credentials, or act on changed payment details.
            <br className="hidden sm:inline" /> Reporting does not verify a
            message or authorize any transaction.
          </p>
        </div>

        {/* Section Heading & Intro */}
        <div className="border-t border-[#e5e0d5] pt-12 mb-10 max-w-[1040px]">
          <h2 className="font-serif text-[32px] leading-[38px] sm:text-[40px] sm:leading-[46px] text-[#23463a] mb-4">
            01. Immediate Risk: Protect Funds &amp; Accounts First
          </h2>
          <p className="font-serif text-[15px] leading-[23px] text-[#34322e]/85 max-w-[760px]">
            If money, account access, or personal identity information may
            already be at risk, act through your own trusted institutions before
            considering a report here.
          </p>
        </div>

        {/* Rows List */}
        <div className="max-w-[1040px] divide-y divide-[#e5e0d5] border-b border-[#e5e0d5] mb-16">
          {IMMEDIATE_RISK_ROWS.map((row) => (
            <div
              key={row.situation}
              className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="font-serif text-[17px] leading-[24px] text-[#23463a]">
                  {row.situation}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="font-serif text-[15px] leading-[23px] text-[#34322e]/85">
                  {row.action}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Image Container */}
        <div className="relative w-full max-w-[1250px] overflow-hidden rounded-[2px] shadow-sm">
          <div className="relative aspect-[16/10] w-full min-h-[380px] sm:min-h-[480px]">
            <Image
              src="/images/report/2.png"
              alt="Person checking messages on a laptop and mobile phone at a desk"
              fill
              sizes="(max-width: 1040px) 100vw, 1040px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
