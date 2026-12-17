"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeftRight, Check, Loader2, Plus, X } from "lucide-react";
import { getMe, type Me, type MyOffice } from "@/lib/garage-api";
import { DASHBOARD_PATH } from "@/lib/links";
import { addOfficeTemplate, officeTemplates, setOfficeTemplates } from "@/lib/office-templates";
import { OFFICE_PLANS, formatInr } from "@/lib/pricing";
import { OFFICE_TEMPLATES, getTemplate } from "@/lib/templates";
import { clearSession, leaveOffice, saveSession, useSession } from "@/lib/session";
import OfficePicker from "./OfficePicker";
import Payouts from "./Payouts";
import { TemplateIcon } from "./TemplateIcon";
import { ButtonLink, Card, Container } from "./ui";

/**
 * The Garage Offices dashboard. After signing in, the visitor picks one of their offices or creates one
 * (components/OfficePicker.tsx, like the Garage seller site). Then: the office's plan and what it costs, and — for an
 * office they founded — its payouts (components/Payouts.tsx) and the templates added to it, with their setup steps.
 * One office holds many templates (lib/office-templates.ts). `?template=` (from "Start for free" on a template's page)
 * offers to add that template to the office.
 */

export default function Dashboard() {
  const session = useSession();
  const params = useSearchParams();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState(false);
  const token = session?.token;

  // useSession is null on the first render even when signed in; wait one tick before showing "signed out".
  useEffect(() => setChecked(true), []);

  const load = useCallback(async () => {
    if (!token) return;
    setError("");
    try {
      setMe(await getMe(token));
    } catch (err) {
      if ((err as { status?: number }).status === 401) clearSession();
      else setError(err instanceof Error ? err.message : "Could not load your offices.");
    }
  }, [token]);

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

  const pending = getTemplate(params.get("template") || "");
  const office = me.organizations.find((o) => o.id === session.orgId && o.status !== "pending");

  if (!office) {
    return (
      <Shell>
        <OfficePicker
          me={me}
          token={session.token}
          templateName={pending?.name}
          onEntered={async (orgId, officeToken, created) => {
            if (created) {
              if (pending) addOfficeTemplate(orgId, pending.slug);
              await load();
              router.replace(DASHBOARD_PATH);
            }
            saveSession({ token: officeToken, email: session.email, orgId });
          }}
        />
      </Shell>
    );
  }

  const founder = office.role === "founder";
  const done = () => router.replace(DASHBOARD_PATH);

  return (
    <Shell>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[14px] text-[#6b665c]">{me.name ? `Welcome, ${me.name.split(" ")[0]}` : me.email}</p>
          <h1 className="text-[32px] font-bold tracking-[-1px] sm:text-[40px]">{office.name}</h1>
        </div>
        <button
          type="button"
          onClick={leaveOffice}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-[#d9d1bd] bg-white px-5 text-[13px] font-semibold hover:border-[#17150f]"
        >
          <ArrowLeftRight className="h-4 w-4" /> Switch office
        </button>
      </div>

      <div className="flex flex-col gap-6">
        {pending && founder && !officeTemplates(office.id).includes(pending.slug) && (
          <Card className="flex flex-wrap items-center justify-between gap-3 border-[#f2c230] bg-[#fffaf0]">
            <p className="text-[15px]">
              Add the <span className="font-semibold">{pending.name}</span> template to {office.name}?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  addOfficeTemplate(office.id, pending.slug);
                  done();
                }}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#17150f] px-5 text-[13px] font-semibold text-white hover:bg-[#2b281f]"
              >
                <Plus className="h-4 w-4" /> Add template
              </button>
              <button type="button" onClick={done} className="h-10 px-3 text-[13px] font-semibold text-[#6b665c]">
                Not now
              </button>
            </div>
          </Card>
        )}
        <OfficeCard office={office} token={session.token} founder={founder} />
      </div>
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

function OfficeCard({ office, token, founder }: { office: MyOffice; token: string; founder: boolean }) {
  const plan = OFFICE_PLANS.find((p) => p.id === office.planSlug);
  const upgrades = OFFICE_PLANS.filter((p) => plan && p.monthly > plan.monthly);

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <OfficeAvatar office={office} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[20px] font-bold">{office.name}</h2>
          <p className="text-[13px] text-[#6b665c]">{founder ? "You founded this office" : office.guest ? "You're a guest here" : "You're a member here"}</p>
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

      {founder ? (
        <>
          <Payouts token={token} orgId={office.id} saleFee={plan ? plan.saleFee : null} />
          <OfficeTemplates orgId={office.id} />
        </>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#d9d1bd] p-4 text-[14px] text-[#6b665c]">
          Payouts and templates are managed by this office&apos;s founders. Create your own office to sell and set it up.
        </p>
      )}

      {founder && upgrades.length > 0 && (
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

/** The templates added to an office, each with its setup steps; add more, or remove one. */
function OfficeTemplates({ orgId }: { orgId: string }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [picking, setPicking] = useState(false);
  useEffect(() => setSlugs(officeTemplates(orgId)), [orgId]);

  const save = (next: string[]) => {
    setOfficeTemplates(orgId, next);
    setSlugs(next);
  };
  const added = slugs.map(getTemplate).filter((t) => t !== undefined);
  const available = OFFICE_TEMPLATES.filter((t) => !slugs.includes(t.slug));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[15px] font-semibold">
          Templates{added.length > 0 && <span className="font-normal text-[#6b665c]"> · {added.length}</span>}
        </h3>
        {available.length > 0 && (
          <button
            type="button"
            onClick={() => setPicking((v) => !v)}
            aria-expanded={picking}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d9d1bd] px-4 text-[13px] font-semibold hover:border-[#17150f]"
          >
            {picking ? "Done" : (<><Plus className="h-4 w-4" /> Add a template</>)}
          </button>
        )}
      </div>

      {picking && (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => save([...slugs, t.slug])}
              className="flex items-start gap-3 rounded-2xl border border-[#ebe4d3] p-3 text-left hover:border-[#17150f]"
            >
              <TemplateIcon name={t.icon} accent={t.accent} />
              <span>
                <span className="block text-[14px] font-semibold">{t.name}</span>
                <span className="block text-[13px] text-[#6b665c]">{t.tagline}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {added.length === 0 && !picking ? (
        <p className="rounded-2xl border border-dashed border-[#d9d1bd] p-4 text-[14px] text-[#6b665c]">
          No templates yet. Add one for each thing you run here: a school, tutor batches, a community and more.
        </p>
      ) : (
        added.map((t) => (
          <div key={t.slug} className="rounded-2xl border border-[#ebe4d3] p-4">
            <div className="mb-3 flex items-center gap-3">
              <TemplateIcon name={t.icon} accent={t.accent} />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold">{t.name}</p>
                <p className="text-[13px] text-[#6b665c]">{t.tagline}</p>
              </div>
              <button
                type="button"
                aria-label={`Remove the ${t.name} template`}
                onClick={() => save(slugs.filter((s) => s !== t.slug))}
                className="rounded-full p-2 text-[#6b665c] hover:bg-[#17150f]/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {t.includes.map((step) => (
                <li key={step.title} className="flex gap-3 rounded-xl bg-[#fbf8f1] p-3">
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
        ))
      )}
    </div>
  );
}
