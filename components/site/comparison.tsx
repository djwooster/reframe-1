import { Check } from "lucide-react";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";

const rows = [
  {
    label: "auth & user management",
    diy: "2-3 days wiring providers, edge cases, and password reset flows.",
    reframe: "supabase auth, configured. email, oauth, and magic links.",
  },
  {
    label: "billing & subscriptions",
    diy: "a weekend lost to stripe docs and webhook debugging.",
    reframe: "checkout, customer portal, and webhooks — wired up.",
  },
  {
    label: "onboarding flow",
    diy: "if you get to it at all, it's one unstyled form.",
    reframe: "a polished, multi-step flow that matches your brand.",
  },
  {
    label: "design system",
    diy: "buy a ui kit, then spend weeks making it look like you.",
    reframe: "an editorial design system, tokens included.",
  },
  {
    label: "database schema & rls",
    diy: "trial, error, and a few too many 'permission denied' nights.",
    reframe: "tables, policies, and migrations — written and tested.",
  },
  {
    label: "time to first deploy",
    diy: "one to two weeks, if nothing goes sideways.",
    reframe: "under an hour, including coffee.",
  },
  {
    label: "total cost",
    diy: "$0 up front. your time is worth more than $149, though.",
    reframe: "$149. once. no seats, no subscriptions.",
  },
];

export function Comparison() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="the alternative"
            title="you could build this yourself."
            description="plenty of people do. here's roughly what that costs versus opening a folder and getting to work."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border p-8">
              <p className="font-mono text-sm text-muted-foreground">
                building it yourself
              </p>
              <ul className="mt-6">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-medium">{row.label}</p>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {row.diy}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-accent/30 bg-foreground p-8 text-background">
              <p className="font-mono text-sm text-background/60">
                with reframe
              </p>
              <ul className="mt-6">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-start gap-3 border-b border-background/10 py-4 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-medium">{row.label}</p>
                      <p className="mt-1.5 text-sm text-background/70">
                        {row.reframe}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
