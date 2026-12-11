import assert from "node:assert/strict";
import { getToolExampleInputs } from "../lib/tool-example-inputs";
import { getAllTools } from "../lib/tools/tools-data";
import { getActiveTemplateByToolSlug } from "../lib/templates/get-active-template";
import { renderTemplate } from "../lib/templates/render-template";
import { validateRequiredFields } from "../lib/validations/generate";

const tools = getAllTools();
assert.equal(tools.length, 8);

for (const tool of tools) {
  for (const locale of ["en", "es"] as const) {
    const input = getToolExampleInputs(tool, locale);
    assert.ok(input, `${locale}/${tool.slug}: expected a complete example`);
    const { template } = getActiveTemplateByToolSlug(tool.slug, locale, input.tone);
    assert.ok(template, `${locale}/${tool.slug}: expected matching template`);
    for (const field of tool.fields) {
      if (field.required) assert.ok(input[field.name], `${locale}/${tool.slug}: ${field.name} missing`);
      if (field.type === "select") assert.ok(field.options?.[locale]?.includes(input[field.name]));
      if (field.type === "date" && input[field.name]) assert.match(input[field.name], /^\d{4}-\d{2}-\d{2}$/);
    }
    assert.equal(validateRequiredFields(tool, input, locale, template.inputSchema), null);
    assert.ok(renderTemplate(template.templateBody, input, { locale }).includes(input.full_name));
  }
}

const coverLetter = tools[0];
assert.equal(getToolExampleInputs({ ...coverLetter, slug: "unknown-example" }, "en"), null);
assert.equal(getToolExampleInputs({
  ...coverLetter,
  fields: [...coverLetter.fields, { ...coverLetter.fields[0], name: "new_required_field", required: true }]
}, "en"), null);

console.log("Verified draft generation from valid fictional inputs for all 16 localized generator routes.");
