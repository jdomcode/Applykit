"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";
import { getAboutPath, getContactPath, getHomePath, getPrivacyPath, getTermsPath, getToolsPath } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/config";
import { BrandMark } from "@/components/brand/brand-mark";

function NavLink({ href, active, children }: Readonly<{ href: string; active?: boolean; children: React.ReactNode }>) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-[color:var(--brand-soft)] hover:text-slate-950"
    >
      {children}
    </Link>
  );
}

export function Header({ locale }: Readonly<{ locale: Locale }>) {
  const alternateLocale = locale === "en" ? "es" : "en";

  const pathname = (usePathname() ?? "").replace(/\/$/, "");
  const equivalentPage = [getHomePath, getToolsPath, getAboutPath, getContactPath, getPrivacyPath, getTermsPath]
    .find((getPath) => getPath(locale) === pathname);
  const toolSlug = pathname.startsWith(getToolsPath(locale) + "/")
    ? pathname.slice(getToolsPath(locale).length + 1) : "";
  const alternatePath = toolSlug && !toolSlug.includes("/")
    ? getToolsPath(alternateLocale) + "/" + toolSlug
    : (equivalentPage ?? getHomePath)(alternateLocale);
  const primaryLinks = (
    <>
      <NavLink href={getToolsPath(locale)} active={pathname === getToolsPath(locale)}>{locale === "es" ? "Generadores" : "Generators"}</NavLink>
      <a href={locale === "es" ? "/es/calculadoras/" : "/en/calculators/"} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[color:var(--brand-soft)]">{locale === "es" ? "Calculadoras" : "Calculators"}</a>
      <a href={locale === "es" ? "/es/guias/" : "/en/guides/"} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[color:var(--brand-soft)]">{locale === "es" ? "Guías" : "Guides"}</a>
      <NavLink href={getAboutPath(locale)} active={pathname === getAboutPath(locale)}>{locale === "es" ? "Sobre nosotros" : "About"}</NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-[color:var(--surface)]">
      <Container className="flex min-h-18 items-center justify-between gap-4 py-3">
        <Link href={getHomePath(locale)} className="group inline-flex items-center gap-3" aria-label={locale === "es" ? "Inicio de ApplyKit" : "ApplyKit home"}>
          <BrandMark caption={locale === "es" ? "Aplica con claridad" : "Apply with clarity"} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
          {primaryLinks}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={alternatePath}
            hrefLang={alternateLocale}
            lang={alternateLocale}
            className="rounded-lg border border-[color:var(--border)] bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-[color:var(--brand-border-strong)] hover:bg-[color:var(--brand-soft)] hover:text-slate-950"
          >
            {locale === "es" ? "English" : "Español"}
          </Link>
        </div>

        <details className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-[color:var(--border)] bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-[color:var(--brand-soft)]">
            {locale === "es" ? "Menú" : "Menu"}
            <span aria-hidden="true" className="text-slate-500 transition group-open:rotate-180">⌄</span>
          </summary>
          <div className="absolute right-0 mt-3 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-[color:var(--border)] bg-white p-3 shadow-xl shadow-slate-950/10">
            <nav className="grid gap-1" aria-label={locale === "es" ? "Navegación móvil" : "Mobile navigation"}>
              {primaryLinks}
              <Link
                href={alternatePath}
            hrefLang={alternateLocale}
            lang={alternateLocale}
                className="rounded-2xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[color:var(--brand-soft)] hover:text-slate-950"
              >
                {locale === "es" ? "English" : "Español"}
              </Link>
            </nav>
          </div>
        </details>
      </Container>
    </header>
  );
}
