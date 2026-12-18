"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Paintbrush, Pencil, Plus, X } from "lucide-react";
import {
  OFFICE_TEMPLATES_CHANGED,
  addOfficeTemplate,
  officeTemplateFields,
  officeTemplates,
  removeOfficeTemplate,
  setOfficeTemplateFields,
  type TemplateFieldValues,
} from "@/lib/office-templates";
import { CUSTOMIZATION_CHANGED, customizedFields } from "@/lib/template-customization";
import {
  BLANK_TEMPLATE,
  OFFICE_TEMPLATES,
  TEMPLATE_CATEGORIES,
  getTemplate,
  missingRequiredFields,
  type OfficeTemplate,
  type TemplateCategory,
  type TemplateField,
} from "@/lib/templates";
import { cn } from "@/lib/utils";
import { TemplateIcon } from "./TemplateIcon";
import { Card } from "./ui";

const FIELD =
  "h-11 w-full rounded-xl border border-line bg-sheet px-3.5 text-[14px] text-ink outline-none placeholder:text-faint focus:border-marker";
const LABEL = "text-[12px] font-semibold uppercase tracking-[0.08em] text-graphite";

/**
 * Guided template setup for a selected office:
 * 1. If the office has no templates yet, prompt the founder to pick one from the predefined templates.
 * 2. Once a template is selected, show the basic fields required for that template and save them per office.
 * 3. Founders can also edit saved details, view setup steps, or add more templates to the same office.
 */
export default function OfficeTemplates({
  orgId,
  officeName,
  onTemplateSelected,
}: {
  orgId: string;
  officeName: string;
  onTemplateSelected?: (slug: string) => void;
}) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [fieldsBySlug, setFieldsBySlug] = useState<Record<string, TemplateFieldValues>>({});
  const [picking, setPicking] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [category, setCategory] = useState<TemplateCategory | "all">("all");

  const sync = useCallback(() => {
    const nextSlugs = officeTemplates(orgId);
    setSlugs(nextSlugs);
    const nextFields: Record<string, TemplateFieldValues> = {};
    for (const slug of nextSlugs) {
      nextFields[slug] = officeTemplateFields(orgId, slug);
    }
    setFieldsBySlug(nextFields);
  }, [orgId]);

  useEffect(() => {
    sync();
    setPicking(false);
    setEditingSlug(null);
    setCategory("all");
  }, [sync]);

  useEffect(() => {
    window.addEventListener(OFFICE_TEMPLATES_CHANGED, sync);
    window.addEventListener(CUSTOMIZATION_CHANGED, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(OFFICE_TEMPLATES_CHANGED, sync);
      window.removeEventListener(CUSTOMIZATION_CHANGED, sync);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  // Each template with the setup fields the founder customized for this office.
  const added = slugs
    .map(getTemplate)
    .filter((t): t is OfficeTemplate => t !== undefined)
    .map((t) => ({ ...t, fields: customizedFields(orgId, t) }));
  const available = [BLANK_TEMPLATE, ...OFFICE_TEMPLATES].filter((t) => !slugs.includes(t.slug));
  const showPicker = added.length === 0 || picking;

  function selectTemplate(template: OfficeTemplate) {
    addOfficeTemplate(orgId, template.slug);
    setPicking(false);
    setEditingSlug(template.slug);
    setCategory("all");
    onTemplateSelected?.(template.slug);
  }

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold tracking-[-0.4px]">
            {added.length === 0 ? `Select a template for ${officeName}` : "Office templates"}
          </h2>
          <p className="mt-1 text-[14px] text-graphite">
            {added.length === 0
              ? "Choose one of our predefined templates below. Once selected, fill in a few basic fields for it."
              : `Configured for ${officeName}. One office can hold multiple templates.`}
          </p>
        </div>

        {added.length > 0 && available.length > 0 && (
          <button
            type="button"
            onClick={() => setPicking((v) => !v)}
            aria-expanded={picking}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-line bg-sheet px-4 text-[13px] font-semibold hover:border-marker"
          >
            {picking ? (
              "Cancel"
            ) : (
              <>
                <Plus className="h-4 w-4" /> Add another template
              </>
            )}
          </button>
        )}
      </div>

      {showPicker && (
        <TemplatePickerGrid
          templates={available}
          category={category}
          onCategoryChange={setCategory}
          onSelect={selectTemplate}
        />
      )}

      {added.length > 0 && (
        <div className="flex flex-col gap-4">
          {added.map((t) => {
            const savedValues = fieldsBySlug[t.slug] || {};
            const needsSetup = missingRequiredFields(t, savedValues).length > 0;
            const isEditing = editingSlug === t.slug || needsSetup;

            return (
              <div key={t.slug} className="rounded-2xl border border-rule bg-sheet p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <TemplateIcon name={t.icon} accent={t.accent} />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[16px] font-bold">{t.name}</h3>
                        {needsSetup ? (
                          <span className="rounded-full bg-marker/15 px-2.5 py-0.5 text-[11px] font-semibold text-marker">
                            Basic fields required
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-ok/15 px-2.5 py-0.5 text-[11px] font-semibold text-ok">
                            <Check className="h-3 w-3" /> Saved
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-graphite">{t.tagline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      href={`/dashboard/customize?${new URLSearchParams({ office: orgId, template: t.slug, name: officeName })}`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-marker px-3 text-[12px] font-semibold text-black hover:bg-amber"
                    >
                      <Paintbrush className="h-3 w-3" /> Customize
                    </Link>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => setEditingSlug(t.slug)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-sheet px-3 text-[12px] font-semibold text-ink hover:border-marker"
                      >
                        <Pencil className="h-3 w-3" /> Edit fields
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label={`Remove the ${t.name} template`}
                      onClick={() => {
                        if (editingSlug === t.slug) setEditingSlug(null);
                        removeOfficeTemplate(orgId, t.slug);
                      }}
                      className="rounded-full p-2 text-graphite hover:bg-ink/5"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {isEditing ? (
                  <TemplateFieldsForm
                    template={t}
                    savedValues={savedValues}
                    canCancel={!needsSetup}
                    canSwitchTemplate={needsSetup && added.length === 1}
                    onCancel={() => setEditingSlug(null)}
                    onSwitchTemplate={() => {
                      setEditingSlug(null);
                      removeOfficeTemplate(orgId, t.slug);
                    }}
                    onSave={(values) => {
                      setOfficeTemplateFields(orgId, t.slug, values);
                      setEditingSlug(null);
                    }}
                  />
                ) : (
                  <SavedTemplateSummary template={t} values={savedValues} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

function TemplatePickerGrid({
  templates,
  category,
  onCategoryChange,
  onSelect,
}: {
  templates: OfficeTemplate[];
  category: TemplateCategory | "all";
  onCategoryChange: (c: TemplateCategory | "all") => void;
  onSelect: (t: OfficeTemplate) => void;
}) {
  const filters: { id: TemplateCategory | "all"; label: string }[] = [
    { id: "all", label: "All" },
    ...TEMPLATE_CATEGORIES.filter((c) => templates.some((t) => t.category === c.id)),
  ];
  const shown = category === "all" ? templates : templates.filter((t) => t.category === category);

  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="Template categories" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={category === f.id}
            onClick={() => onCategoryChange(f.id)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              category === f.id
                ? "bg-marker text-black"
                : "border border-rule bg-sheet text-graphite hover:border-line"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => {
          const catLabel = TEMPLATE_CATEGORIES.find((c) => c.id === t.category)?.label;
          return (
            <button
              key={t.slug}
              type="button"
              onClick={() => onSelect(t)}
              className="group flex flex-col justify-between gap-3 rounded-2xl border border-rule bg-sheet p-4 text-left transition-all hover:border-marker hover:shadow-[0_12px_30px_-20px_rgba(23,21,15,0.35)]"
            >
              <div className="flex w-full items-start justify-between gap-2">
                <TemplateIcon name={t.icon} accent={t.accent} />
                {catLabel && (
                  <span className="rounded-full bg-sheet px-2.5 py-0.5 text-[11px] font-medium text-graphite">
                    {catLabel}
                  </span>
                )}
              </div>
              <div>
                <p className="text-[15px] font-semibold text-ink">{t.name}</p>
                <p className="mt-0.5 text-[13px] leading-[19px] text-graphite">{t.tagline}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-marker group-hover:text-ink">
                Select template <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TemplateFieldsForm({
  template,
  savedValues,
  canCancel,
  canSwitchTemplate,
  onCancel,
  onSwitchTemplate,
  onSave,
}: {
  template: OfficeTemplate;
  savedValues: TemplateFieldValues;
  canCancel: boolean;
  canSwitchTemplate: boolean;
  onCancel: () => void;
  onSwitchTemplate: () => void;
  onSave: (values: TemplateFieldValues) => void;
}) {
  const [draft, setDraft] = useState<TemplateFieldValues>(() => ({ ...savedValues }));
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft({ ...savedValues });
    setError("");
  }, [template.slug, savedValues]);

  function setValue(key: string, value: string) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned: TemplateFieldValues = {};
    for (const field of template.fields) {
      const val = (draft[field.key] ?? "").trim();
      if (val) cleaned[field.key] = val;
    }
    const missing = missingRequiredFields(template, cleaned);
    if (missing.length > 0) {
      setError(`Please fill in: ${missing.map((m) => m.label).join(", ")}.`);
      return;
    }
    onSave(cleaned);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4 border-t border-rule pt-4">
      <div>
        <p className="text-[14px] font-semibold text-ink">Basic details for {template.name}</p>
        <p className="text-[13px] text-graphite">Fill in the required fields below to configure this template.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {template.fields.map((field) => (
          <FieldInput
            key={field.key}
            field={field}
            value={draft[field.key] ?? ""}
            onChange={(v) => setValue(field.key, v)}
          />
        ))}
      </div>

      {error && (
        <p role="alert" className="text-[13px] font-medium text-danger">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {canSwitchTemplate ? (
          <button
            type="button"
            onClick={onSwitchTemplate}
            className="text-[13px] font-semibold text-graphite hover:text-ink"
          >
            Choose a different template
          </button>
        ) : canCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="text-[13px] font-semibold text-graphite hover:text-ink"
          >
            Cancel
          </button>
        ) : (
          <span />
        )}

        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-marker px-6 text-[13px] font-semibold text-black hover:bg-amber"
        >
          Save template details
        </button>
      </div>
    </form>
  );
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: TemplateField;
  value: string;
  onChange: (value: string) => void;
}) {
  const isTextarea = field.type === "textarea";

  return (
    <label className={cn("flex flex-col gap-1.5", isTextarea && "sm:col-span-2")}>
      <span className={LABEL}>
        {field.label}
        {field.required ? (
          <span className="ml-1 text-danger">*</span>
        ) : (
          <span className="ml-1.5 font-normal normal-case tracking-normal text-faint">(optional)</span>
        )}
      </span>

      {field.type === "select" ? (
        <span className="relative">
          <select
            required={field.required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={cn(FIELD, "appearance-none pr-10", !value && "text-faint")}
          >
            <option value="">Select…</option>
            {(field.options || []).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
        </span>
      ) : isTextarea ? (
        <textarea
          required={field.required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={3}
          className="w-full resize-none rounded-xl border border-line bg-sheet p-3.5 text-[14px] text-ink outline-none placeholder:text-faint focus:border-marker"
        />
      ) : (
        <input
          type={field.type === "number" ? "number" : "text"}
          min={field.type === "number" ? "0" : undefined}
          required={field.required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={FIELD}
        />
      )}

      {field.helperText && <span className="text-[12px] text-faint">{field.helperText}</span>}
    </label>
  );
}

function SavedTemplateSummary({ template, values }: { template: OfficeTemplate; values: TemplateFieldValues }) {
  const filled = template.fields.filter((f) => (values[f.key] ?? "").trim().length > 0);

  return (
    <div className="mt-4 flex flex-col gap-4 border-t border-rule pt-4">
      {filled.length > 0 && (
        <dl className="grid gap-3 sm:grid-cols-2">
          {filled.map((field) => (
            <div
              key={field.key}
              className={cn("rounded-xl bg-sheet px-3.5 py-2.5", field.type === "textarea" && "sm:col-span-2")}
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-graphite">{field.label}</dt>
              <dd className="mt-0.5 text-[14px] font-medium text-ink">{values[field.key]}</dd>
            </div>
          ))}
        </dl>
      )}

      <div>
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-graphite">
          What this template sets up
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {template.includes.map((step) => (
            <li key={step.title} className="flex gap-3 rounded-xl bg-sheet p-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-line">
                <Check className="h-3 w-3 text-faint" />
              </span>
              <span>
                <span className="block text-[14px] font-semibold">{step.title}</span>
                <span className="block text-[13px] text-graphite">{step.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
