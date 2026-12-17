"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Badge, Building2, Check, ChevronDown, Crown, Loader2, Plus, Sparkles } from "lucide-react";
import { createStarterOffice, getCategories, selectOffice, type Me, type MyOffice } from "@/lib/garage-api";
import { cn } from "@/lib/utils";

/**
 * After signing in: pick one of your offices, or create a new one — the same choice, and the same calls, as the
 * Garage seller site's /select-organization (POST /auth/select-org to enter an office; the Garage app's office
 * creation to make one, on the free Starter plan). Offices still waiting to approve you are listed but can't be entered.
 */

const isPending = (o: MyOffice) => o.status === "pending";
const isHq = (o: MyOffice) => Boolean(o.parent) || o.name.toLowerCase().includes("garage");
const roleLabel = (o: MyOffice) => (o.guest ? "Guest" : o.role === "founder" ? "Founder" : "Member");

function uniqueOffices(orgs: MyOffice[]) {
  const seen = new Set<string>();
  return orgs.filter((o) => o.id && !seen.has(o.id) && seen.add(o.id));
}

/** Preselect your own office if you have one, else Garage HQ, else the first you can enter. */
function defaultOffice(orgs: MyOffice[]) {
  const open = orgs.filter((o) => !isPending(o));
  return open.find((o) => o.role === "founder") || open.find(isHq) || open[0] || null;
}

const FIELD =
  "h-12 w-full rounded-xl border border-[#d9d1bd] bg-white px-4 text-[15px] text-[#17150f] outline-none placeholder:text-[#a39d8f] focus:border-[#17150f]";
const LABEL = "text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b665c]";

export default function OfficePicker({
  me,
  token,
  templateName,
  onEntered,
}: {
  me: Me;
  token: string;
  templateName?: string;
  /** `created` when the office was just made here. */
  onEntered: (orgId: string, token: string, created: boolean) => Promise<void> | void;
}) {
  const orgs = uniqueOffices(me.organizations);
  const [mode, setMode] = useState<"select" | "create">(orgs.length ? "select" : "create");
  const [selectedId, setSelectedId] = useState(defaultOffice(orgs)?.id || "");
  const [entering, setEntering] = useState<string | null>(null);
  const [error, setError] = useState("");
  const selected = orgs.find((o) => o.id === selectedId && !isPending(o)) || null;

  async function enter(org: MyOffice) {
    if (isPending(org) || entering) return;
    setEntering(org.id);
    setError("");
    try {
      await onEntered(org.id, await selectOffice(token, me.id, org.id), false);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Could not open ${org.name}.`);
      setEntering(null);
    }
  }

  const tab = (active: boolean) =>
    cn(
      "flex items-center justify-center gap-2 rounded-xl py-2.5 text-[14px] font-semibold transition-colors",
      active ? "bg-[#17150f] text-white" : "text-[#6b665c] hover:bg-[#17150f]/5 hover:text-[#17150f]"
    );

  return (
    <div className="flex max-w-[680px] flex-col gap-6">
      <div>
        <h1 className="text-[32px] font-bold tracking-[-1px] sm:text-[40px]">
          {mode === "select" ? "Choose your office" : "Create a new office"}
        </h1>
        <p className="mt-2 text-[15px] text-[#6b665c]">
          {mode === "select"
            ? `Pick an office you're in, or create a new one, for ${me.email}.`
            : `Free on the Starter plan. Then add templates for everything you run${templateName ? `, starting with ${templateName}` : ""}.`}
        </p>
      </div>

      <div role="tablist" aria-label="Office" className="grid grid-cols-2 gap-1 rounded-2xl border border-[#ebe4d3] bg-white p-1">
        <button type="button" role="tab" aria-selected={mode === "select"} onClick={() => setMode("select")} className={tab(mode === "select")}>
          <Building2 className="h-4 w-4" /> Select existing office
        </button>
        <button type="button" role="tab" aria-selected={mode === "create"} onClick={() => setMode("create")} className={tab(mode === "create")}>
          <Plus className="h-4 w-4" /> Create new office
        </button>
      </div>

      {mode === "select" ? (
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className={LABEL}>Your offices ({orgs.filter((o) => !isPending(o)).length})</span>
            <span className="text-[12px] text-[#a39d8f]">Click to select, double-click to open</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {orgs.map((o) => {
              const pending = isPending(o);
              const isSelected = !pending && o.id === selectedId;
              const Role = o.role === "founder" ? Crown : Badge;
              return (
                <button
                  key={o.id}
                  type="button"
                  disabled={pending || Boolean(entering)}
                  title={pending ? "Waiting for the office to approve your request" : undefined}
                  onClick={() => setSelectedId(o.id)}
                  onDoubleClick={() => enter(o)}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative flex flex-col justify-between gap-4 rounded-2xl border bg-white p-4 text-left transition-colors",
                    pending
                      ? "cursor-not-allowed border-[#ebe4d3] opacity-60"
                      : isSelected
                        ? "border-[#17150f] ring-2 ring-[#f2c230]"
                        : "border-[#ebe4d3] hover:border-[#17150f]"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex size-11 items-center justify-center overflow-hidden rounded-xl bg-[#17150f] text-[#f2c230]">
                      {o.icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={o.icon} alt="" className="size-full object-cover" />
                      ) : isHq(o) ? (
                        <Sparkles className="h-5 w-5" />
                      ) : (
                        <Building2 className="h-5 w-5" />
                      )}
                    </span>
                    <span className="flex items-center gap-1.5">
                      {pending ? (
                        <span className="rounded bg-[#ebe4d3] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#6b665c]">
                          Pending approval
                        </span>
                      ) : isHq(o) ? (
                        <span className="rounded bg-[#f2c230]/25 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#8a6500]">
                          Default HQ
                        </span>
                      ) : null}
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded-full border",
                          isSelected ? "border-[#17150f] bg-[#17150f] text-white" : "border-[#d9d1bd]"
                        )}
                      >
                        {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </span>
                  </div>
                  <span className="flex flex-col gap-1">
                    <span className="truncate text-[15px] font-semibold">{o.name}</span>
                    <span className="flex items-center gap-1.5 text-[12px] text-[#6b665c]">
                      <Role className="h-3 w-3 text-[#8a6500]" /> {roleLabel(o)}
                    </span>
                  </span>
                  {entering === o.id && (
                    <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/70">
                      <Loader2 className="h-5 w-5 animate-spin" />
                    </span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setMode("create")}
              className="flex min-h-[140px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#d9d1bd] bg-white p-5 text-center hover:border-[#17150f]"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-[#f2c230]/25 text-[#8a6500]">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-[14px] font-semibold">Add office</span>
              <span className="text-[12px] text-[#a39d8f]">Create a new one</span>
            </button>
          </div>

          {error && (
            <p role="alert" className="text-[13px] text-[#b42318]">
              {error}
            </p>
          )}
          <button
            type="button"
            disabled={!selected || Boolean(entering)}
            onClick={() => selected && enter(selected)}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#17150f] text-[14px] font-semibold text-white hover:bg-[#2b281f] disabled:opacity-50"
          >
            {entering ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Opening office…
              </>
            ) : (
              <>
                Continue to {selected ? selected.name : "office"} <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      ) : (
        <CreateOffice token={token} canGoBack={orgs.length > 0} onBack={() => setMode("select")} onCreated={onEntered} />
      )}
    </div>
  );
}

function CreateOffice({
  token,
  canGoBack,
  onBack,
  onCreated,
}: {
  token: string;
  canGoBack: boolean;
  onBack: () => void;
  onCreated: (orgId: string, token: string, created: boolean) => Promise<void> | void;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  async function create(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || saving) return;
    setSaving(true);
    setError("");
    try {
      const office = await createStarterOffice(token, {
        name: name.trim(),
        category: category || undefined,
        description: description.trim() || undefined,
      });
      await onCreated(office.orgId, office.token, true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your office. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={create} className="flex flex-col gap-5 rounded-[24px] border border-[#ebe4d3] bg-white p-6 sm:p-7">
      <label className="flex flex-col gap-1.5">
        <span className={LABEL}>Office name</span>
        <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sunrise Tutorials" className={FIELD} />
      </label>
      {categories.length > 0 && (
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Category (optional)</span>
          <span className="relative">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={cn(FIELD, "appearance-none pr-10", !category && "text-[#a39d8f]")}>
              <option value="">Select a category…</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a39d8f]" />
          </span>
        </label>
      )}
      <label className="flex flex-col gap-1.5">
        <span className="flex justify-between">
          <span className={LABEL}>Description (optional)</span>
          <span className="text-[12px] text-[#a39d8f]">{description.length}/280</span>
        </span>
        <textarea
          value={description}
          maxLength={280}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What you teach, sell or run here"
          className="h-24 w-full resize-none rounded-xl border border-[#d9d1bd] bg-white p-4 text-[15px] outline-none placeholder:text-[#a39d8f] focus:border-[#17150f]"
        />
      </label>
      {error && (
        <p role="alert" className="text-[13px] text-[#b42318]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ebe4d3] pt-5">
        {canGoBack ? (
          <button type="button" onClick={onBack} className="text-[14px] font-semibold text-[#6b665c] hover:text-[#17150f]">
            Back to your offices
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={name.trim().length < 2 || saving}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#17150f] px-7 text-[14px] font-semibold text-white hover:bg-[#2b281f] disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create office & continue"}
        </button>
      </div>
    </form>
  );
}
