import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { acIa as c } from "@/content/acIa";
import { t } from "@/content/ui";

const sectionClass = "box-border px-6 md:px-24 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 border-b";
const h2Class =
  "m-0 font-[family-name:var(--font-display)] font-medium text-[28px] md:text-[32px] leading-tight text-(--color-blue)";
const labelClass = "block text-[13px] font-semibold uppercase tracking-wide text-(--color-secondary)";
const hairline = { borderColor: "var(--color-hairline)" };

/** Borrador del marco AC-IA. Solo en español; página oculta (sin menú ni sitemap). */
export function AcIaFramework() {
  const ui = t("es");

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "var(--color-ivory)" }}>
      <a className="skip-link" href="#contenido">
        {ui.skipLink}
      </a>
      <SiteHeader locale="es" />
      <main id="contenido" className="flex flex-col">
        <section
          className="box-border px-6 md:px-24 pt-16 pb-12 md:pt-24 md:pb-16 flex flex-col gap-6 border-b"
          style={hairline}
        >
          <p className="m-0 text-sm font-medium tracking-wide uppercase text-(--color-secondary)">{c.eyebrow}</p>
          <h1 className="m-0 flex flex-col gap-3">
            <span className="font-[family-name:var(--font-display)] font-medium text-[48px] md:text-[80px] leading-[1.05] tracking-wide text-(--color-blue)">
              {c.title}
            </span>
            <span className="font-[family-name:var(--font-display)] font-medium text-[22px] md:text-[28px] leading-snug text-(--color-blue)">
              {c.subtitle}
            </span>
          </h1>
          <p className="m-0 text-lg md:text-xl leading-relaxed text-(--color-secondary) max-w-[70ch]">{c.intro}</p>
          <dl className="m-0 mt-2 grid grid-cols-3 gap-4 md:gap-6 max-w-[900px]">
            {c.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1 border-t pt-4" style={hairline}>
                <dt className="text-[15px] leading-snug text-(--color-secondary)">{s.label}</dt>
                <dd className="m-0 font-[family-name:var(--font-display)] text-[36px] md:text-[44px] leading-none text-(--color-metric)">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="por-que-t" className={sectionClass} style={hairline} data-sr>
          <h2 id="por-que-t" className={`md:col-span-4 ${h2Class}`}>
            {c.whyTitle}
          </h2>
          <div className="md:col-span-7 flex flex-col gap-4">
            {c.why.map((p) => (
              <p key={p} className="m-0 text-lg leading-relaxed text-(--color-blue) max-w-[70ch]">
                {p}
              </p>
            ))}
          </div>
        </section>

        <section aria-labelledby="dimensiones-t" className={sectionClass} style={hairline} data-sr>
          <div className="md:col-span-12 flex flex-col gap-2">
            <h2 id="dimensiones-t" className={h2Class}>
              {c.dimensionsTitle}
            </h2>
            <p className="m-0 text-lg leading-relaxed text-(--color-secondary)">{c.dimensionsIntro}</p>
          </div>
          <ol className="md:col-span-12 m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {c.dimensions.map((d) => (
              <li key={d.name} className="flex flex-col gap-2 border-t pt-4" style={hairline}>
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-display)] text-[48px] leading-none text-(--color-metric)"
                >
                  {d.number}
                </span>
                <h3 className="m-0 font-[family-name:var(--font-display)] font-semibold text-[22px] text-(--color-blue)">
                  {d.name}
                </h3>
                <p className="m-0 text-[16px] font-medium leading-snug text-(--color-blue)">{d.question}</p>
                <p className="m-0 text-[15px] leading-relaxed text-(--color-secondary)">
                  <span className={labelClass}>{c.learnerLabel}</span>
                  {d.learner}
                </p>
                <p
                  className="m-0 pl-3 text-[15px] leading-relaxed text-(--color-blue)"
                  style={{ borderLeft: "2px solid var(--color-rose)" }}
                >
                  <span className={labelClass}>{c.designLabel}</span>
                  {d.design}
                </p>
                <p className="m-0 mt-auto pt-2 text-[13px] leading-snug text-(--color-secondary)">
                  <span className="font-semibold uppercase tracking-wide">{c.constructLabel}:</span> {d.construct}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="evidencias-t" className={sectionClass} style={hairline} data-sr>
          <div className="md:col-span-4 flex flex-col gap-4">
            <h2 id="evidencias-t" className={h2Class}>
              {c.evidenceModelTitle}
            </h2>
            <p className="m-0 text-[16px] leading-relaxed text-(--color-secondary)">{c.evidenceModelIntro}</p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">
            <ul className="m-0 p-0 list-none flex flex-col">
              {c.evidences.map((e) => (
                <li
                  key={e.name}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 border-t"
                  style={hairline}
                >
                  <h3 className="sm:col-span-3 m-0 text-[17px] font-semibold text-(--color-blue)">{e.name}</h3>
                  <p className="sm:col-span-4 m-0 text-[16px] leading-snug font-medium text-(--color-blue)">
                    <span className="sr-only">{c.evidenceHeads.observes}: </span>
                    {e.observes}
                  </p>
                  <p className="sm:col-span-5 m-0 text-[15px] leading-relaxed text-(--color-secondary)">
                    <span className="sr-only">{c.evidenceHeads.examples}: </span>
                    {e.examples}
                  </p>
                </li>
              ))}
            </ul>
            <p className="m-0 text-[15px] leading-relaxed text-(--color-secondary) max-w-[70ch]">{c.evidenceModelNote}</p>
          </div>
        </section>

        <section aria-labelledby="investigacion-t" className={sectionClass} style={hairline} data-sr>
          <div className="md:col-span-4 flex flex-col gap-4">
            <h2 id="investigacion-t" className={h2Class}>
              {c.researchTitle}
            </h2>
            <p className="m-0 text-[16px] leading-relaxed text-(--color-secondary)">{c.researchIntro}</p>
          </div>
          <ul className="md:col-span-8 m-0 p-0 list-none flex flex-col">
            {c.findings.map((f) => (
              <li key={f.href} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 border-t" style={hairline}>
                <p className="md:col-span-6 m-0 text-[16px] leading-relaxed text-(--color-blue)">
                  <span className={labelClass}>{c.researchHeads.finding}</span>
                  {f.finding}
                </p>
                <div className="md:col-span-6 flex flex-col gap-2">
                  <p
                    className="m-0 pl-3 text-[16px] leading-relaxed text-(--color-blue)"
                    style={{ borderLeft: "2px solid var(--color-rose)" }}
                  >
                    <span className={labelClass}>{c.researchHeads.decision}</span>
                    {f.decision}
                  </p>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${c.researchHeads.source}: ${f.source} ${ui.opensInNewTab}`}
                    className="inline-flex items-center min-h-11 text-[15px] font-medium w-fit"
                  >
                    {f.source}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="leerlo-t" className={sectionClass} style={hairline} data-sr>
          <h2 id="leerlo-t" className={`md:col-span-4 ${h2Class}`}>
            {c.limitsTitle}
          </h2>
          <ul className="md:col-span-7 m-0 pl-5 flex flex-col gap-3 text-lg leading-relaxed text-(--color-blue) max-w-[70ch]">
            {c.limits.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="evident-t" className={sectionClass} style={hairline} data-sr>
          <h2 id="evident-t" className={`md:col-span-4 ${h2Class}`}>
            {c.evidentTitle}
          </h2>
          <div className="md:col-span-7 flex flex-col gap-6">
            <p className="m-0 text-lg leading-relaxed text-(--color-blue) max-w-[70ch]">{c.evident}</p>
            <Link
              href={c.backHref}
              className="inline-flex items-center h-11 px-5 rounded-lg bg-(--color-blue) text-(--color-ivory) no-underline font-medium text-[15px] w-fit"
            >
              {c.backLabel}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter locale="es" />
    </div>
  );
}
