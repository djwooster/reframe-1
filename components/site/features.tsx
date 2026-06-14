import { Fragment } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";

function AuthVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="border-b border-border px-4 py-3 sm:px-6">
        <span className="font-mono text-xs text-muted-foreground">
          lib/supabase/auth.ts
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
        <code>
          <span className="text-muted-foreground">
            {"// pre-wired session handling"}
          </span>
          {"\n"}
          <span className="text-accent">export async function</span> getUser
          () {"{"}
          {"\n"}
          {"  "}
          <span className="text-accent">const</span> supabase ={" "}
          createClient();{"\n"}
          {"  "}
          <span className="text-accent">const</span>{" "}
          {"{ data }"} = <span className="text-accent">await</span>{" "}
          supabase.auth.getUser();{"\n"}
          {"  "}
          <span className="text-accent">return</span> data.user;{"\n"}
          {"}"}
        </code>
      </pre>
    </div>
  );
}

function BillingVisual() {
  const perks = ["unlimited projects", "priority support", "5 team seats"];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">current plan</p>
          <p className="mt-1 text-lg font-medium">pro — $29/mo</p>
        </div>
        <span className="rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">
          active
        </span>
      </div>
      <div className="mt-6 space-y-3">
        {perks.map((perk) => (
          <div
            key={perk}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Check className="size-4 text-accent" />
            {perk}
          </div>
        ))}
      </div>
      <button className="mt-6 w-full rounded-lg border border-border py-2 text-sm transition-colors hover:bg-muted">
        manage subscription
      </button>
    </div>
  );
}

function OnboardingVisual() {
  const steps = ["workspace", "team", "billing"];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background p-6 sm:p-8">
      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <Fragment key={step}>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs",
                  i === 0
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-sm sm:inline",
                  i === 0 ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && <div className="h-px flex-1 bg-border" />}
          </Fragment>
        ))}
      </div>
      <div className="mt-8 space-y-4">
        <div>
          <label className="text-xs text-muted-foreground">
            workspace name
          </label>
          <div className="mt-1.5 rounded-lg border border-border px-3 py-2 text-sm">
            acme inc.
          </div>
        </div>
        <div>
          <label className="text-xs text-muted-foreground">subdomain</label>
          <div className="mt-1.5 flex items-center rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground">
            acme<span className="text-foreground">.reframe.app</span>
          </div>
        </div>
      </div>
      <button className="mt-6 w-full rounded-lg bg-foreground py-2 text-sm text-background transition-opacity hover:opacity-90">
        continue
      </button>
    </div>
  );
}

const features = [
  {
    eyebrow: "auth",
    title: "auth, solved before you ask.",
    description:
      "email/password, magic links, and oauth — wired to supabase with row-level security policies already written. protected routes, session refresh, and a /login page that doesn't look like a tutorial.",
    visual: <AuthVisual />,
  },
  {
    eyebrow: "billing",
    title: "billing that doesn't fight back.",
    description:
      "stripe checkout, customer portal, and webhooks that actually update your database. plans, trials, and upgrades — configured, not improvised at 1am.",
    visual: <BillingVisual />,
  },
  {
    eyebrow: "onboarding",
    title: "onboarding that converts.",
    description:
      "a multi-step flow for workspace setup, team invites, and plan selection — built from the same components as the rest of the app, so it never feels bolted on.",
    visual: <OnboardingVisual />,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="what's included"
            title="the parts of a saas nobody enjoys building."
            description="reframe ships the unglamorous, load-bearing pieces — done once, done properly, so you can spend your time on the part that's actually your idea."
          />
        </Reveal>

        <div className="mt-16 space-y-16 sm:space-y-24">
          {features.map((feature, i) => (
            <div
              key={feature.eyebrow}
              className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <Reveal className={cn(i % 2 === 1 && "md:order-2")}>
                {feature.visual}
              </Reveal>
              <Reveal
                delay={0.08}
                className={cn(i % 2 === 1 && "md:order-1")}
              >
                <p className="text-sm font-medium text-accent">
                  {feature.eyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {feature.title}
                </h3>
                <p className="mt-4 text-muted-foreground">
                  {feature.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
