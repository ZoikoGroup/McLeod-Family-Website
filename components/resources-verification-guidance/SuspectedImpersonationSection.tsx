const responseColumns = [
  {
    title: "Already transferred funds?",
    text: "Contact your bank or payment provider immediately using independently verified contact details and follow their urgent incident procedures. This page cannot reverse transfers or guarantee recovery.",
  },
  {
    title: "Already shared credentials?",
    text: "Immediately contact your account or service provider through a trusted route to revoke credentials, reset authentication methods and secure affected accounts.",
  },
  {
    title: "Reporting suspicious activity",
    text: "A dedicated reporting intake is displayed only when a monitored, staffed reporting service is operational. Do not upload confidential evidence or attachments through general public forms.",
  },
];

export function SuspectedImpersonationSection() {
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
        05. If You Suspect Impersonation or Have Already Acted
      </h2>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {responseColumns.map((item) => (
          <li key={item.title} className="border-t border-swirl pt-6">
            <h3 className="font-serif text-[18px] leading-[22.5px] text-te-papa-green">
              {item.title}
            </h3>
            <p className="pt-3 font-serif text-[17px] leading-[26.35px] text-dune">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
