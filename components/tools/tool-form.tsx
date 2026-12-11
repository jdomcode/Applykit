import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { ToolDefinition, ToolField } from "@/lib/tools/tools-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getToolExampleInputs } from "@/lib/tool-example-inputs";

const subscribeToHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

type ToolFormProps = Readonly<{
  tool: ToolDefinition;
  locale: Locale;
  isGenerating: boolean;
  onGenerate: (inputData: Record<string, string>) => void;
  onClear: () => void;
}>;

function FieldControl({ field, locale }: Readonly<{ field: ToolField; locale: Locale }>) {
  const copy = field.translations[locale];
  const id = `field-${field.name}`;

  if (field.type === "textarea") {
    return <Textarea id={id} name={field.name} placeholder={copy.placeholder} required={field.required} />;
  }

  if (field.type === "select") {
    return (
      <Select id={id} name={field.name} defaultValue="" required={field.required}>
        <option value="" disabled>
          {locale === "es" ? "Selecciona una opción" : "Select an option"}
        </option>
        {(field.options?.[locale] ?? []).map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
    );
  }

  return <Input id={id} name={field.name} type={field.type} placeholder={copy.placeholder} required={field.required} />;
}

export function ToolForm({ tool, locale, isGenerating, onGenerate, onClear }: ToolFormProps) {
  const copy = tool.translations[locale];
  const formRef = useRef<HTMLFormElement>(null);
  const ready = useSyncExternalStore(subscribeToHydration, clientReady, serverReady);
  const [exampleStatus, setExampleStatus] = useState<"loaded" | "hasInput" | null>(null);
  const example = getToolExampleInputs(tool, locale);
  const isSpanish = locale === "es";

  function loadExample() {
    const form = formRef.current;
    if (!form || !example) return;

    // Do not replace any text or selections someone has already entered.
    if (Array.from(new FormData(form).values()).some((value) => typeof value === "string" && value !== "")) {
      setExampleStatus("hasInput");
      return;
    }

    for (const [name, value] of Object.entries(example)) {
      const field = form.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        field.value = value;
      }
    }
    setExampleStatus("loaded");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const inputData: Record<string, string> = {};

    for (const [key, value] of formData.entries()) {
      inputData[key] = typeof value === "string" ? value : "";
    }

    onGenerate(inputData);
  }

  function handleReset() {
    setExampleStatus(null);
    onClear();
  }

  return (
    <section className="brand-panel min-w-0 rounded-[2rem] p-5 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--brand-accent-strong)]">{locale === "es" ? "Formulario" : "Form"}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{copy.formTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {locale === "es" ? "Completa los campos para crear tu documento." : "Complete the fields below to create your document."}
        </p>
        {example ? (
          <Button type="button" variant="secondary" onClick={loadExample} disabled={!ready || isGenerating} className="mt-4">
            {isSpanish ? "Probar con un ejemplo" : "Try an example"}
          </Button>
        ) : null}
        <p className="text-sm leading-6 text-slate-600 empty:mt-0 [&:not(:empty)]:mt-3" role="status">
          {exampleStatus === "loaded"
            ? isSpanish
              ? "Ejemplo ficticio cargado. Puedes editar los campos y generar un borrador. No se envía nada."
              : "Fictional example loaded. You can edit the fields and generate a draft. Nothing is sent."
            : exampleStatus === "hasInput"
              ? isSpanish
                ? "Tu información sigue intacta. Para cargar un ejemplo, primero limpia el formulario."
                : "Your information was not changed. Clear the form first to load an example."
              : ""}
        </p>
      </div>

      <noscript>
        <p className="mt-3 text-sm leading-6 text-slate-600">{isSpanish ? "Activa JavaScript para generar el texto en tu navegador. El ejemplo resuelto está más abajo." : "Enable JavaScript to generate text in your browser. A worked example is available below."}</p>
      </noscript>
      <form ref={formRef} className="mt-7" onSubmit={handleSubmit} onReset={handleReset}>
        <fieldset disabled={!ready} className="grid min-w-0 gap-5">
          {tool.fields.map((field) => {
            const copy = field.translations[locale];

            return (
              <div key={field.name} className="grid gap-2">
                <label htmlFor={`field-${field.name}`} className="text-sm font-medium text-slate-800">
                  {copy.label}
                  {field.required ? <span className="text-slate-500"> *</span> : null}
                </label>
                <FieldControl field={field} locale={locale} />
                {copy.helper ? <p className="text-xs leading-5 text-slate-500">{copy.helper}</p> : null}
              </div>
            );
          })}

          <div className="flex flex-col gap-3 border-t border-[color:var(--border)] pt-5 sm:flex-row sm:items-center">
            <Button type="submit" className="w-full sm:w-auto" disabled={!ready || isGenerating}>
              {isGenerating ? (locale === "es" ? "Generando..." : "Generating...") : locale === "es" ? "Generar documento" : "Generate document"}
            </Button>
            <Button type="reset" variant="ghost" className="w-full sm:w-auto" disabled={!ready || isGenerating}>
              {locale === "es" ? "Limpiar" : "Clear"}
            </Button>
          </div>
        </fieldset>
      </form>
    </section>
  );
}
