import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { getToolsPath } from "@/lib/i18n/navigation";
import { ToolGrid } from "@/components/tools/tool-grid";
import { DataSourceNotice } from "@/components/tools/data-source-notice";
import { getPublicTools } from "@/lib/tools/public-tools";
import { ButtonLink } from "@/components/ui/button";
import { buildHomeMetadata } from "@/lib/seo/metadata";
import { AdSlot } from "@/components/ads/ad-slot";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

type HomePageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return buildHomeMetadata(locale, dictionary.home.title, dictionary.home.description);
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const es = locale === "es";
  const base = getToolsPath(locale).replace(/\/$/, "");
  const calculatorBase = es ? "/es/calculadoras/" : "/en/calculators/";
  const toolsResult = await getPublicTools(locale);
  const paths = [
    [es ? "Enviar mi CV" : "Send my résumé", es ? "Redacta el correo que acompaña tu CV para una vacante concreta." : "Write the email that accompanies your résumé for a specific opening.", base + "/job-application-email-generator/"],
    [es ? "Dar seguimiento" : "Follow up", es ? "Retoma una entrevista o conversación y pregunta por el próximo paso." : "Pick up after an interview or conversation and ask about the next step.", base + "/follow-up-email-generator/"],
    [es ? "Comparar dos ofertas" : "Compare two offers", es ? "Resta transporte y otros gastos de trabajo para comparar lo que deja cada oferta." : "Subtract commuting and other work expenses to compare what each offer leaves you.", calculatorBase + "job-offer-comparison/"]
  ];
  return (
    <>
      <Container className="py-10 sm:py-16 lg:py-20">
        <section className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
          <div>
            <h1 className="ak-editorial max-w-xl text-[color:var(--foreground)] text-5xl leading-[.98] sm:text-7xl">{es ? "Postúlate con claridad." : "Apply with clarity."}</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[color:var(--muted)] sm:text-lg">{es ? "Prepara el correo que acompaña tu CV, dale seguimiento a una entrevista o compara una oferta antes de responder." : "Write the email that accompanies your résumé, follow up after an interview, or compare an offer before you reply."}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <ButtonLink href={base + "/"}>{es ? "Preparar mi postulación" : "Prepare my application"}</ButtonLink>
              <a className="font-semibold text-[color:var(--foreground)] underline decoration-[color:var(--border-strong)] underline-offset-4" href={calculatorBase}>{es ? "Ver calculadoras" : "Browse calculators"}</a>
            </div>
            <p className="mt-5 text-sm text-[color:var(--muted)]">{es ? "Sin cuenta. Editas el texto antes de copiarlo." : "No account. Edit your draft before you copy it."}</p>
          </div>
          <div className="ak-paper rounded-lg p-4 sm:p-8">
            <figure className="ak-document rounded-sm px-5 py-6 sm:px-8 sm:py-8">
              <figcaption className="ak-example-label text-xs font-semibold uppercase">{es ? "Ejemplo · Seguimiento tras una entrevista" : "Example · Interview follow-up"}</figcaption>
              <p className="mt-4 border-b border-[color:var(--border)] pb-3 text-base font-semibold text-[color:var(--foreground)]">{es ? "Asunto: Seguimiento · Analista de operaciones" : "Subject: Follow-up · Operations Analyst"}</p>
              <p className="mt-4 text-sm leading-6 text-[color:var(--muted)]">{es ? "Hola, Marta:" : "Hi Marta,"}</p>
              <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{es ? "Gracias por la entrevista del martes. Me interesó conocer cómo su equipo revisa la calidad de los informes. ¿Podrías indicarme cuál es el próximo paso del proceso?" : "Thank you for Tuesday’s interview. I enjoyed learning how your team reviews report quality. Could you let me know the next step in the process?"}</p>
              <a className="mt-4 inline-flex text-sm font-semibold text-[color:var(--foreground)] underline underline-offset-4" href={paths[1][2]}>{es ? "Redactar mi seguimiento" : "Draft my follow-up"} →</a>
            </figure>
          </div>
        </section>
      </Container>

      <section id="how-it-works" className="border-y border-[color:var(--border)] bg-[color:var(--surface)] py-10 sm:py-12">
        <Container>
          <h2 className="ak-editorial text-3xl text-[color:var(--foreground)] sm:text-4xl">{es ? "¿Qué necesitas hacer hoy?" : "What do you need to do today?"}</h2>
          <div className="mt-5 grid gap-x-7 sm:grid-cols-3">
            {paths.map(([title, description, href], index) => (
              <a key={href} href={href} className="ak-route grid grid-cols-[auto_1fr_auto] items-start gap-3 py-4 sm:py-6">
                <span aria-hidden="true" className="ak-example-label mt-1 text-xs font-bold">0{index + 1}</span>
                <span><strong className="block text-[color:var(--foreground)]">{title}</strong><span className="mt-1 block text-sm leading-6 text-[color:var(--muted)]">{description}</span></span>
                <span aria-hidden="true" className="text-[color:var(--foreground)]">→</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <AdSlot locale={locale} placement="home_before_tools" className="mb-12" />
        <h2 className="ak-editorial text-3xl text-[color:var(--foreground)] sm:text-4xl">{es ? "Todos los generadores" : "All writing tools"}</h2>
        <p className="mb-6 mt-2 leading-7 text-[color:var(--muted)]">{es ? "Elige el documento, completa los campos y revisa el resultado antes de enviarlo." : "Choose a document, fill in the fields, and review the draft before you send it."}</p>
        <DataSourceNotice locale={locale} source={toolsResult.source} error={toolsResult.error} />
        <ToolGrid tools={toolsResult.tools} locale={locale} />
      </Container>
    </>
  );
}
