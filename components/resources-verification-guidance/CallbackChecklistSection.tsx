export function CallbackChecklistSection() {
  return (
    <section
      id="callback-checklist"
      aria-labelledby="callback-checklist-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="callback-checklist-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        04. Independent Callback Checklist &amp; Safe Fallback
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Do not call a telephone number, scan a QR code or follow a link supplied within the
        communication you are trying to verify. Obtain the contact route separately from an
        independently established official source.
      </p>

      <div className="mt-6 max-w-[800px] border-l-2 border-te-papa-green bg-swirl/28 p-6">
        <p className="font-serif text-[17px] leading-[26.35px] text-dune">
          If no verified contact route can be established: Stop and do not execute the sensitive
          instruction. Never guess a domain, reply to a disputed thread or rely on an unverified
          directory listing.
        </p>
      </div>
    </section>
  );
}
