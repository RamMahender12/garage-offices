"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Loader2, Plus } from "lucide-react";
import { createStarterOffice, getMe, type Me, type MyOffice } from "@/lib/garage-api";
import { DASHBOARD_PATH, startFreeHref } from "@/lib/links";
import { OFFICE_PLANS, formatInr } from "@/lib/pricing";
import { OFFICE_TEMPLATES, getTemplate, type OfficeTemplate } from "@/lib/templates";
import { clearSession, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import Payouts from "./Payouts";
import { TemplateIcon } from "./TemplateIcon";
import { ButtonLink, Card, Container } from "./ui";

/**
 * The Garage Offices dashboard: the signed-in visitor's offices with their plan and what it costs them, their payouts
 * (components/Payouts.tsx), the setup
 * steps for the template each office started from, and new-office setup (template → name → free Starter plan).
 * Everything shown comes from the Garage API (/auth/me) or this site's own plan and template data.
 */

// Which template each office was set up from here. The API doesn't keep it, so this browser does.
const TEMPLATES_KEY = "garage_offices_templates";
const readTemplates = (): Record<string, string> => {
  try {
    return JSON.parse(localStorage.getItem(TEMPLATES_KEY) || "{}");
  } catch {
    return {};
  }
};

export default function Dashboard() {
  const session = useSession();
  const params = useSearchParams();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState(false);

  // useSession is null on the first render even when signed in; wait one tick before showing "signed out".
  useEffect(() => setChecked(true), []);

  const load = useCallback(async () => {
    if (!session) return;
    setError("");
    try {
      setMe(await getMe(session.token));
    } catch (err) {
      if ((err as { status?: number }).status === 401) clearSession();
      else setError(err instanceof Error ? err.message : "Could not load your offices.");
    }
  }, [session]);

  useEffect(() => {
    load();
  }, [load]);

  if (!checked) return <Shell />;
  if (!session) {
    return (
      <Shell>
        <Card className="mx-auto max-w-[480px] text-center">
          <h1 className="text-[24px] font-bold tracking-[-0.5px]">Sign in to your dashboard</h1>
          <p className="mt-2 text-[15px] text-[#6b665c]">See your offices, your plan and what to set up next.</p>
          <ButtonLink href={DASHBOARD_PATH} className="mt-6">
            Sign in
          </ButtonLink>
        </Card>
      </Shell>
    );
  }
  if (error) {
    return (
      <Shell>
        <Card className="text-center">
          <p className="text-[15px] text-[#b42318]">{error}</p>
          <button onClick={load} className="mt-4 text-[14px] font-semibold underline">
            Try again
          </button>
        </Card>
      </Shell>
    );
  }
  if (!me) {
    return (
      <Shell>
        <div className="flex justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-[#6b665c]" />
        </div>
      </Shell>
    );
  }

  const owned = me.organizations.filter((o) => o.role === "founder");
  const joined = me.organizations.filter((o) => o.role !== "founder");
  const creating = params.get("new") === "1" || owned.length === 0;

  return (
    <Shell>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[14px] text-[#6b665c]">{me.email}</p>
          <h1 className="text-[32px] font-bold tracking-[-1px] sm:text-[40px]">
            {me.name ? `Welcome, ${me.name.split(" ")[0]}` : "Your offices"}
          </h1>
        </div>
        {!creating && (
          <ButtonLink href={startFreeHref()} variant="gold">
            <Plus className="h-4 w-4" /> New office
          </ButtonLink>
        )}
      </div>

      {creating ? (
        <NewOffice
          token={session.token}
          initialTemplate={params.get("template") || ""}
          canCancel={owned.length > 0}
          onCreated={async () => {
            await load();
            router.replace(DASHBOARD_PATH);
          }}
        />
      ) : (
        <div className="flex flex-col gap-6">
          {owned.map((o) => (
            <OfficeCard key={o.id} office={o} token={session.token} />
          ))}
        </div>
      )}

      {joined.length > 0 && !creating && (
        <section className="mt-12">
          <h2 className="mb-4 text-[18px] font-bold">Offices you&apos;re a member of</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {joined.map((o) => (
              <Card key={o.id} className="flex items-center gap-3 p-4 sm:p-4">
                <OfficeAvatar office={o} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{o.name}</p>
                  <p className="text-[13px] capitalize text-[#6b665c]">{o.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}
    </Shell>
  );
}

function Shell({ children }: { children?: React.ReactNode }) {
  return <Container className="min-h-[70vh] pb-24 pt-[120px]">{children}</Container>;
}

function OfficeAvatar({ office }: { office: MyOffice }) {
  return office.icon ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={office.icon} alt="" className="size-11 shrink-0 rounded-2xl object-cover" />
  ) : (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#17150f] text-[16px] font-bold text-[#f2c230]">
      {office.name.charAt(0).toUpperCase()}
    </span>
  );
}

function OfficeCard({ office, token }: { office: MyOffice; token: string }) {
  const plan = OFFICE_PLANS.find((p) => p.id === office.planSlug);
  const template = getTemplate(readTemplates()[office.id] || "");
  const upgrades = OFFICE_PLANS.filter((p) => plan && p.monthly > plan.monthly);

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <OfficeAvatar office={office} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[20px] font-bold">{office.name}</h2>
          <p className="text-[13px] text-[#6b665c]">{template ? `${template.name} template` : "Your office"}</p>
        </div>
        <span className="rounded-full bg-[#f2c230]/20 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8a6500]">
          {plan?.name || office.planName || "No plan yet"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Plan" value={plan ? (plan.monthly ? `${formatInr(plan.monthly)}/month` : "Free") : office.planName || "—"} />
        <Stat label="Garage fee on sales" value={plan ? `${Math.round(plan.saleFee * 100)}%` : "—"} />
        <Stat label="Members" value={plan ? (plan.memberLimit ? `Up to ${plan.memberLimit}` : "Unlimited") : "—"} />
      </div>

      <Payouts token={token} orgId={office.id} saleFee={plan ? plan.saleFee : null} />

      {template && (
        <div>
          <h3 className="mb-3 text-[15px] font-semibold">Set up your {template.name.toLowerCase()} office</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {template.includes.map((step) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-[#ebe4d3] p-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#d9d1bd]">
                  <Check className="h-3 w-3 text-[#a39d8f]" />
                </span>
                <span>
                  <span className="block text-[14px] font-semibold">{step.title}</span>
                  <span className="block text-[13px] text-[#6b665c]">{step.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {upgrades.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#17150f] p-4 text-white">
          <p className="text-[14px]">
            <span className="font-semibold">{upgrades[0].name}</span> lowers the Garage fee to{" "}
            {Math.round(upgrades[0].saleFee * 100)}%{plan?.memberLimit ? " and removes the member limit" : ""}.
          </p>
          <Link href="/pricing" className="rounded-full bg-[#f2c230] px-4 py-2 text-[13px] font-semibold text-[#17150f]">
            Compare plans
          </Link>
        </div>
      )}
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-[#fbf8f1] p-4">
      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b665c]">{label}</p>
      <p className="mt-1 text-[18px] font-bold">{value}</p>
    </div>
  );
}

function NewOffice({
  token,
  initialTemplate,
  canCancel,
  onCreated,
}: {
  token: string;
  initialTemplate: string;
  canCancel: boolean;
  onCreated: () => Promise<void>;
}) {
  const [template, setTemplate] = useState<OfficeTemplate | undefined>(getTemplate(initialTemplate));
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function create(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || saving) return;
    setSaving(true);
    setError("");
    try {
      const { orgId } = await createStarterOffice(token, {
        name: name.trim(),
        description: template?.tagline,
      });
      if (template) localStorage.setItem(TEMPLATES_KEY, JSON.stringify({ ...readTemplates(), [orgId]: template.slug }));
      await onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your office. Please try again.");
      setSaving(false);
    }
  }

  return (
    <Card className="flex flex-col gap-8">
      <div>
        <h2 className="text-[24px] font-bold tracking-[-0.5px]">Create your office</h2>
        <p className="mt-1 text-[15px] text-[#6b665c]">Free on the Starter plan. Upgrade any time.</p>
      </div>

      <div>
        <h3 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6b665c]">1. Pick a template</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICE_TEMPLATES.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => setTemplate(t)}
              aria-pressed={template?.slug === t.slug}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors",
                template?.slug === t.slug ? "border-[#17150f] bg-[#fbf8f1]" : "border-[#ebe4d3] hover:border-[#d9d1bd]"
              )}
            >
              <TemplateIcon name={t.icon} accent={t.accent} />
              <span>
                <span className="block text-[15px] font-semibold">{t.name}</span>
                <span className="block text-[13px] text-[#6b665c]">{t.tagline}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={create} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6b665c]">2. Name your office</span>
          <input
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sunrise Tutorials"
            className="h-12 w-full max-w-[480px] rounded-xl border border-[#d9d1bd] bg-white px-4 text-[15px] outline-none placeholder:text-[#a39d8f] focus:border-[#17150f]"
          />
        </label>
        {error && (
          <p role="alert" className="text-[13px] text-[#b42318]">
            {error}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={name.trim().length < 2 || saving}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#17150f] px-7 text-[14px] font-semibold text-white hover:bg-[#2b281f] disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create office"}
          </button>
          {canCancel && (
            <Link href={DASHBOARD_PATH} className="text-[14px] font-semibold text-[#6b665c] hover:text-[#17150f]">
              Cancel
            </Link>
          )}
        </div>
      </form>
    </Card>
  );
}
