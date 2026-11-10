export default function LegalSections({
  sections,
}: {
  sections: { title: string; body: string[] }[];
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="divide-y divide-line">
          {sections.map((section) => (
            <div key={section.title} className="py-8 first:pt-0 last:pb-0">
              <h2 className="text-xl font-bold">{section.title}</h2>
              {section.body.map((paragraph, index) => (
                <p key={index} className="mt-4 text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs text-muted">Last updated: November 2026.</p>
      </div>
    </section>
  );
}
