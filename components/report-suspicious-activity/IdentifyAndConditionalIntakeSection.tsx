"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

interface VerificationResource {
  title: string;
  description: string;
  ctaText: string;
  href: string;
}

const VERIFICATION_RESOURCES: VerificationResource[] = [
  {
    title: "Verification Centre",
    description:
      "Authoritative source for official domains, correspondence records and callback protocols.",
    ctaText: "Open the Verification Centre →",
    href: "/verification",
  },
  {
    title: "Verify a Communication",
    description:
      "Four-step independent checking guide for assessing a received message, call or document.",
    ctaText: "Verify a Communication →",
    href: "/verification/verify-communication",
  },
  {
    title: "Official Communication Channels",
    description:
      "Governed directory of confirmed public channels and what channel indicators cannot prove.",
    ctaText: "Official Communication Channels →",
    href: "/verification/official-channels",
  },
];

export default function IdentifyAndConditionalIntakeSection() {
  const [category, setCategory] = useState("");
  const [channel, setChannel] = useState("");
  const [approximateDate, setApproximateDate] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!acknowledged) return;
    setSubmitted(true);
  };

  return (
    <section
      id="identify-and-conditional-intake"
      aria-label="Identify & Independently Verify and Reporting Availability & Conditional Intake"
      className="w-full bg-[#f4f1ea] px-6 py-16 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Part 1: 02. Identify & Independently Verify */}
        <div className="border-t border-[#e5e0d5] pt-12 pb-20 max-w-[1040px]">
          <h2 className="font-serif text-[32px] leading-[38px] sm:text-[40px] sm:leading-[46px] text-[#23463a] mb-6">
            02. Identify &amp; Independently Verify
          </h2>

          {/* Italic Callout */}
          <div className="border-l-2 border-[#d3a75a] pl-4 mb-6 max-w-[780px]">
            <p className="font-serif italic text-[16px] leading-[25px] text-[#34322e]/90">
              An official-looking logo, domain spelling or authenticated email
              signal never authorizes a payment or confidential disclosure on
              its own.
            </p>
          </div>

          <p className="font-serif text-[15px] leading-[23px] text-[#34322e]/85 mb-10 max-w-[780px]">
            Before submitting a report, check whether the communication is
            addressed by our authoritative verification resources:
          </p>

          {/* 3-Column Resource Links */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {VERIFICATION_RESOURCES.map((resource) => (
              <div
                key={resource.title}
                className="border-t border-[#e5e0d5] pt-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-[17px] leading-[24px] text-[#23463a] mb-2">
                    {resource.title}
                  </h3>
                  <p className="font-serif text-[14px] leading-[21px] text-[#34322e]/80 mb-4">
                    {resource.description}
                  </p>
                </div>
                <Link
                  href={resource.href}
                  className="font-serif text-[14px] leading-[20px] text-[#23463a] hover:underline"
                >
                  {resource.ctaText}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: 03. Reporting Availability & Conditional Intake */}
        <div className="border-t border-[#e5e0d5] pt-12 max-w-[1040px]">
          <h2 className="font-serif text-[32px] leading-[38px] sm:text-[40px] sm:leading-[46px] text-[#23463a] mb-4">
            03. Reporting Availability &amp; Conditional Intake
          </h2>
          <p className="font-serif text-[15px] leading-[23px] text-[#34322e]/85 mb-8 max-w-[820px]">
            A public reporting form is enabled only when staffed monitoring,
            privacy notices, retention schedules, and security triage controls
            are operationally confirmed.
          </p>

          {/* Default Mode Notice Box */}
          <div className="border-l-2 border-[#23463a] bg-[#ebe6dc] px-6 py-5 mb-10 max-w-[880px]">
            <span className="inline-block border border-[#b7b1a3] bg-[#f4f1ea]/70 px-2.5 py-1 font-serif text-[11px] leading-[14px] tracking-[0.06em] uppercase text-[#23463a] mb-3">
              DEFAULT MODE: GUIDANCE ONLY
            </span>
            <p className="font-serif text-[14px] leading-[21px] text-[#34322e]/90">
              <strong className="font-medium text-[#23463a]">
                Availability notice:
              </strong>{" "}
              When public reporting intake is not confirmed as active or is
              temporarily unavailable, no submission is processed here. Use the
              safety steps above and independently verified channels—do not send
              confidential evidence through the general Contact the Office form.
            </p>
          </div>

          {/* Conditional Intake Preview Form Box */}
          <div className="border border-[#e5e0d5] bg-[#f9f7f2] p-6 sm:p-10 max-w-[880px]">
            <span className="inline-block border border-[#c5bfb1] bg-[#ebe6dc]/70 px-2.5 py-1 font-serif text-[11px] leading-[14px] tracking-[0.06em] uppercase text-[#23463a] mb-4">
              CONDITIONAL INTAKE PREVIEW (ACTIVE ONLY WHEN GOVERNED)
            </span>

            <h3 className="font-serif text-[26px] leading-[32px] text-[#23463a] mb-2">
              Submit a Minimal Suspicious Activity Report
            </h3>
            <p className="font-serif text-[13px] leading-[20px] text-[#34322e]/80 mb-8 max-w-[720px]">
              Describe what happened without including bank account numbers,
              passwords, MFA codes, identification documents, or private family
              details. File attachments are not accepted.
            </p>

            {submitted ? (
              <div className="border-l-2 border-[#23463a] bg-[#ebe6dc] p-6">
                <h4 className="font-serif text-[18px] leading-[24px] text-[#23463a] mb-2">
                  Preview summary recorded
                </h4>
                <p className="font-serif text-[14px] leading-[21px] text-[#34322e]/85 mb-4">
                  No external submission was processed. When public reporting
                  intake is active, a governed intake service handles minimal
                  reports; otherwise use the Verification Centre and your own
                  trusted channels.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setCategory("");
                    setChannel("");
                    setApproximateDate("");
                    setEmail("");
                    setDescription("");
                    setAcknowledged(false);
                  }}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center border border-[#23463a] bg-transparent px-4 py-2 font-serif text-[13px] text-[#23463a] transition-colors hover:bg-[#23463a] hover:text-[#f4f1ea]"
                >
                  Reset form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1: Category & Channel */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="report-category"
                      className="block font-serif text-[13px] leading-[18px] text-[#23463a] mb-2"
                    >
                      Report category <span className="text-[#993333]">*</span>
                    </label>
                    <select
                      id="report-category"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-white border border-[#d8d2c4] px-3.5 py-2.5 font-serif text-[14px] text-[#34322e] focus:border-[#23463a] focus:outline-none"
                    >
                      <option value="" disabled>
                        Select category...
                      </option>
                      <option value="impersonation">
                        Impersonation of McLeod Family Office or staff
                      </option>
                      <option value="lookalike-domain">
                        Lookalike domain or website
                      </option>
                      <option value="payment-change">
                        Changed bank or payment instructions
                      </option>
                      <option value="solicitation">
                        Unsolicited investment or capital request
                      </option>
                      <option value="other">Other suspicious activity</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="encounter-channel-report"
                      className="block font-serif text-[13px] leading-[18px] text-[#23463a] mb-2"
                    >
                      Where did you encounter it?{" "}
                      <span className="text-[#993333]">*</span>
                    </label>
                    <select
                      id="encounter-channel-report"
                      required
                      value={channel}
                      onChange={(e) => setChannel(e.target.value)}
                      className="w-full bg-white border border-[#d8d2c4] px-3.5 py-2.5 font-serif text-[14px] text-[#34322e] focus:border-[#23463a] focus:outline-none"
                    >
                      <option value="" disabled>
                        Select channel...
                      </option>
                      <option value="email">Email</option>
                      <option value="website">Website or portal</option>
                      <option value="phone-sms">Phone call or SMS</option>
                      <option value="messaging-social">
                        Messaging app or social media
                      </option>
                      <option value="letter-document">
                        Letter or printed document
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Approximate Date & Email for follow-up */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="approximate-date"
                      className="block font-serif text-[13px] leading-[18px] text-[#23463a] mb-2"
                    >
                      Approximate date{" "}
                      <span className="text-[#34322e]/60">(Optional)</span>
                    </label>
                    <input
                      id="approximate-date"
                      type="text"
                      value={approximateDate}
                      onChange={(e) => setApproximateDate(e.target.value)}
                      className="w-full bg-white border border-[#d8d2c4] px-3.5 py-2.5 font-serif text-[14px] text-[#34322e] placeholder:text-[#34322e]/45 focus:border-[#23463a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="followup-email-report"
                      className="block font-serif text-[13px] leading-[18px] text-[#23463a] mb-2"
                    >
                      Email for follow-up{" "}
                      <span className="text-[#34322e]/60">(Optional)</span>
                    </label>
                    <input
                      id="followup-email-report"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Leave blank if you prefer not to be contacted"
                      className="w-full bg-white border border-[#d8d2c4] px-3.5 py-2.5 font-serif text-[14px] text-[#34322e] placeholder:text-[#34322e]/45 focus:border-[#23463a] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 3: Brief description */}
                <div>
                  <label
                    htmlFor="brief-description"
                    className="block font-serif text-[13px] leading-[18px] text-[#23463a] mb-1"
                  >
                    Brief description <span className="text-[#993333]">*</span>
                  </label>
                  <p className="font-serif text-[11px] leading-[16px] text-[#34322e]/70 mb-2">
                    Plain text only (10–1,200 characters). Do not paste
                    passwords, account numbers, identity documents, or full
                    confidential threads.
                  </p>
                  <textarea
                    id="brief-description"
                    required
                    minLength={10}
                    maxLength={1200}
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-white border border-[#d8d2c4] px-3.5 py-2.5 font-serif text-[14px] text-[#34322e] focus:border-[#23463a] focus:outline-none"
                  />
                  <div className="mt-1 text-right font-serif text-[11px] text-[#34322e]/65">
                    {description.length} / 1,200 characters
                  </div>
                </div>

                {/* Row 4: Acknowledgment Checkbox */}
                <div className="border-t border-[#e5e0d5] pt-5">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={acknowledged}
                      onChange={(e) => setAcknowledged(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 border-[#c5bfb1] text-[#23463a] focus:ring-[#23463a]"
                    />
                    <span className="font-serif text-[12px] leading-[18px] text-[#34322e]/85">
                      I understand this preview is not an active public intake
                      channel, must not contain sensitive secrets or
                      confidential attachments, and does not verify messages or
                      authorize any transaction.
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center bg-[#23463a] px-5 py-2.5 font-serif text-[13px] text-[#f4f1ea] transition-opacity hover:opacity-90"
                  >
                    Submit suspicious activity report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
