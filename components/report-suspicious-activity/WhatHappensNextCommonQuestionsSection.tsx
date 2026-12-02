import Image from "next/image";

interface CommonQuestion {
  question: string;
  answer: string;
}

const COMMON_QUESTIONS: CommonQuestion[] = [
  {
    question:
      "Does submitting a report verify a message or authorize a payment?",
    answer:
      "No. A report receipt confirms only that a submission was recorded when intake is active. It never validates a sender, confirms authenticity, or approves a financial instruction.",
  },
  {
    question: "Can I report without providing my email address?",
    answer:
      "Yes, contact details are optional where permitted by policy. Note that technical service logs may still be processed for security and abuse prevention as described in our Privacy Notice.",
  },
  {
    question: "Why can't I upload screenshots or email attachments here?",
    answer:
      "To protect visitors and systems from malware and inadvertent disclosure of sensitive personal or financial records, file uploads are disabled on the public form.",
  },
  {
    question: "Does this page replace contacting my bank or local authorities?",
    answer:
      "No. If funds have been transferred, credentials compromised, or formal legal reporting is required, contact your bank, service provider, or appropriate local authority directly through trusted channels.",
  },
];

export default function WhatHappensNextCommonQuestionsSection() {
  return (
    <section
      id="what-happens-next-common-questions"
      aria-label="04. What Happens Next & Common Questions"
      className="w-full bg-[#f4f1ea] px-6 py-16 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Top Feature Image */}
        <div className="relative mb-16 w-full max-w-[1250px] overflow-hidden rounded-[2px] shadow-sm">
          <div className="relative aspect-[16/10] w-full min-h-[360px] sm:min-h-[460px]">
            <Image
              src="/images/report/3.png"
              alt="City lights across Earth at night viewed from orbit"
              fill
              sizes="(max-width: 960px) 100vw, 960px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Section Heading */}
        <div className="border-t border-[#e5e0d5] pt-12 mb-10 max-w-[960px]">
          <h2 className="font-serif text-[32px] leading-[38px] sm:text-[40px] sm:leading-[46px] text-[#23463a]">
            04. What Happens Next &amp; Common Questions
          </h2>
        </div>

        {/* Questions List */}
        <div className="max-w-[960px] divide-y divide-[#e5e0d5] border-b border-[#e5e0d5]">
          {COMMON_QUESTIONS.map((item) => (
            <div key={item.question} className="py-7">
              <h3 className="font-serif text-[17px] leading-[24px] text-[#23463a] mb-2">
                {item.question}
              </h3>
              <p className="font-serif text-[15px] leading-[23px] text-[#34322e]/85 max-w-[780px]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
