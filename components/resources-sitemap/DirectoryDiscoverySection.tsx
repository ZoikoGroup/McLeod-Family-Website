const discoveryColumns = [
  {
    title: "HTML Sitemap",
    text: "Accessible, server-rendered directory of published public pages grouped by institutional function.",
  },
  {
    title: "Optional XML Sitemap",
    text: "Where technically enabled for search crawlers, a separate machine-readable XML file lists only preferred, indexable canonical URLs.",
  },
  {
    title: "Governed Route Registry",
    text: "Every listed destination is verified for HTTP 200 availability, canonical alignment and public classification prior to publication.",
  },
];

export function DirectoryDiscoverySection() {
  return (
    <section
      id="human-readable-directory"
      aria-labelledby="human-readable-directory-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="human-readable-directory-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Human-Readable Directory &amp; Technical Discovery
      </h2>

      <blockquote className="mt-6 max-w-[800px] border-l-2 border-[#D3A75A] pl-6">
        <p className="font-serif text-[20px] leading-[29px] text-te-papa-green italic">
          A sitemap should make the public institution easier to navigate without making the private
          institution easier to enumerate.
        </p>
      </blockquote>

      <p className="max-w-[800px] pt-8 font-serif text-[17px] leading-[26.35px] text-dune">
        This HTML Sitemap is designed for people—including counterparties, legal reviewers and
        visitors using keyboard or screen-reader navigation—without requiring JavaScript.
      </p>

      <ul className="grid max-w-[1000px] grid-cols-1 gap-8 pt-8 md:grid-cols-3">
        {discoveryColumns.map((item) => (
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
