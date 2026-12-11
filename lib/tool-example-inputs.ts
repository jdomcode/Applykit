import type { Locale } from "@/lib/i18n/config";
import type { ToolDefinition } from "@/lib/tools/tools-data";

type Example = Readonly<Record<string, string>>;
type LocalizedExample = Readonly<{ common: Example; en?: Example; es?: Example }>;

// Fictional inputs only. Keep claims about real people, employers, and market rates out.
const examples: Readonly<Partial<Record<string, LocalizedExample>>> = {
  "cover-letter-generator": {
    common: { full_name: "Lucía Campos", company_name: "Estudio Brújula" },
    es: { job_title: "Asistente editorial", main_skills: "Corregir textos y organizar un calendario de publicaciones", experience_level: "Inicial", length: "Estándar", tone: "Formal" },
    en: { job_title: "Editorial Assistant", main_skills: "Copyediting and maintaining a publication calendar", experience_level: "Entry level", length: "Standard", tone: "Formal" }
  },
  "job-application-email-generator": {
    common: { full_name: "Mateo Torres", company_name: "Operaciones Ladera" },
    es: { job_title: "Auxiliar de inventario", attachment_note: "Adjunto mi CV en PDF.", tone: "Corto" },
    en: { job_title: "Inventory Assistant", attachment_note: "I have attached my résumé as a PDF.", tone: "Short" }
  },
  "follow-up-email-generator": {
    common: { full_name: "Emma Reyes", interviewer_name: "Alex", company_name: "Taller Delta", interview_date: "2026-10-06" },
    es: { job_title: "Analista de soporte", tone: "Amable" },
    en: { job_title: "Support Analyst", tone: "Friendly" }
  },
  "recruiter-message-generator": {
    common: { full_name: "Nicolás Vega", platform: "LinkedIn" },
    es: { target_role: "Analista QA", years_experience: "2 años", main_skills: "Pruebas de API y reproducción de fallos", tone: "Directo" },
    en: { target_role: "QA Analyst", years_experience: "2 years", main_skills: "API testing and bug reproduction", tone: "Direct" }
  },
  "resignation-letter-generator": {
    common: { full_name: "Camila Robles", company_name: "Servicios Claro Sur", last_working_day: "2027-01-29", tone: "Formal" },
    es: { job_title: "Coordinadora de operaciones" },
    en: { job_title: "Operations Coordinator" }
  },
  "salary-negotiation-email-generator": {
    common: { full_name: "Daniel Prado", company_name: "Datos Lucero", tone: "Formal" },
    es: { job_title: "Analista de datos", current_offer: "RD$70,000 mensuales de sueldo base", target_range: "RD$75,000 a RD$80,000 mensuales de sueldo base", reason: "El puesto combina la preparación de informes con la automatización de tareas repetitivas." },
    en: { job_title: "Data Analyst", current_offer: "USD 60,000 per year in base salary", target_range: "USD 64,000 to 68,000 per year in base salary", reason: "The role combines reporting with automation of recurring tasks." }
  },
  "linkedin-bio-generator": {
    common: { full_name: "Valeria Ríos" },
    es: { current_role: "Diseñadora de producto", industry: "Software educativo", main_skills: "Entrevistas a usuarios y prototipos accesibles", career_goal: "Diseñar herramientas que faciliten el aprendizaje", tone: "Amable" },
    en: { current_role: "Product Designer", industry: "Education software", main_skills: "User interviews and accessible prototyping", career_goal: "Design tools that make learning easier", tone: "Friendly" }
  },
  "professional-bio-generator": {
    common: { full_name: "Adrián Gil" },
    es: { current_role: "Analista de logística", years_experience: "3 años", main_skills: "Seguimiento de embarques y conciliación de inventario", tone: "Corto" },
    en: { current_role: "Logistics Analyst", years_experience: "3 years", main_skills: "Shipment tracking and inventory reconciliation", tone: "Short" }
  }
};

export function getToolExampleInputs(tool: ToolDefinition, locale: Locale): Record<string, string> | null {
  const example = examples[tool.slug];
  if (!example) return null;
  const inputs: Example = { ...example.common, ...example[locale], language: locale === "es" ? "Español" : "English" };

  const values: Record<string, string> = {};
  for (const field of tool.fields) {
    const value = inputs[field.name];
    if (value && (field.type !== "select" || field.options?.[locale]?.includes(value))) {
      values[field.name] = value;
    } else if (field.required) {
      // A changed form should never offer an incomplete or invalid sample.
      return null;
    }
  }
  return values;
}
