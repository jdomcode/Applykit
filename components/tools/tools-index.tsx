import { Container } from "@/components/ui/container";
import type { Locale } from "@/lib/i18n/config";
import type { ToolDefinition } from "@/lib/tools/tools-data";
import { ToolGrid } from "@/components/tools/tool-grid";
import { DataSourceNotice } from "@/components/tools/data-source-notice";
import { AdSlot } from "@/components/ads/ad-slot";

const groups = [
  {
    id: "applications",
    en: ["Apply and follow up", "Write to a hiring team before or after an interview."],
    es: ["Postularte y dar seguimiento", "Escribe al equipo de contratación antes o después de una entrevista."],
    slugs: ["job-application-email-generator", "cover-letter-generator", "recruiter-message-generator", "follow-up-email-generator"]
  },
  {
    id: "profile",
    en: ["Present your experience", "Summarize your skills for LinkedIn, a portfolio, or a short introduction."],
    es: ["Presentar tu experiencia", "Resume tus habilidades para LinkedIn, un portafolio o una presentación breve."],
    slugs: ["linkedin-bio-generator", "professional-bio-generator"]
  },
  {
    id: "transition",
    en: ["Negotiate or leave a role", "Request a change to an offer or set out the details of a resignation."],
    es: ["Negociar o salir de un puesto", "Pide un cambio a una oferta o deja claros los detalles de tu renuncia."],
    slugs: ["salary-negotiation-email-generator", "resignation-letter-generator"]
  }
];

export function ToolsIndex({
  locale, tools, source, error
}: Readonly<{ locale: Locale; tools: ToolDefinition[]; source: "local-code"; error?: string }>) {
  const es = locale === "es";
  const grouped = groups.map((group) => ({
    ...group,
    tools: group.slugs.flatMap((slug) => tools.filter((tool) => tool.slug === slug))
  })).filter((group) => group.tools.length > 0);
  const other = tools.filter((tool) => !groups.some((group) => group.slugs.includes(tool.slug)));

  return (
    <Container className="py-10 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="ak-editorial text-4xl leading-tight text-[color:var(--foreground)] sm:text-6xl">
          {es ? "Generadores de documentos laborales" : "Job-search writing tools"}
        </h1>
        <p className="mt-4 text-base leading-7 text-[color:var(--muted)] sm:text-lg">
          {es ? "Elige qué necesitas escribir. Completa los campos y revisa el borrador antes de copiarlo o enviarlo." : "Choose what you need to write. Fill in the fields, then review your draft before copying or sending it."}
        </p>
      </div>
      <nav aria-label={es ? "Tipos de documento" : "Document types"} className="my-7 border-y border-[color:var(--border)] py-4">
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          {grouped.map((group) => <li key={group.id}><a className="underline underline-offset-4" href={`#${group.id}`}>{group[locale][0]}</a></li>)}
          {other.length > 0 ? <li><a className="underline underline-offset-4" href="#other-tools">{es ? "Otros generadores" : "Other writing tools"}</a></li> : null}
        </ul>
      </nav>
      <DataSourceNotice locale={locale} source={source} error={error} />
      {grouped.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="mb-10 scroll-mt-28">
          <h2 id={`${group.id}-title`} className="ak-editorial text-3xl text-[color:var(--foreground)]">{group[locale][0]}</h2>
          <p className="mb-5 mt-2 leading-7 text-[color:var(--muted)]">{group[locale][1]}</p>
          <ToolGrid tools={group.tools} locale={locale} />
        </section>
      ))}
      {other.length > 0 ? (
        <section id="other-tools" className="mb-10 scroll-mt-28">
          <h2 className="ak-editorial mb-5 text-3xl">{es ? "Otros generadores" : "Other writing tools"}</h2>
          <ToolGrid tools={other} locale={locale} />
        </section>
      ) : null}
      <AdSlot locale={locale} placement="tools_index_after_grid" className="mt-12" />
    </Container>
  );
}
