import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";

const included = [
  "full source code, yours to keep",
  "supabase auth + database schema",
  "stripe billing + customer portal",
  "multi-step onboarding flow",
  "shadcn/ui component library",
  "claude code conventions & prompts",
  "email templates, resend-ready",
  "lifetime updates",
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-border py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="pricing"
            title="one price. yours forever."
            description="no tiers to compare, no seats to count. pay once, ship as many products as you want."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-border p-8 sm:p-12">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl font-semibold tracking-tight sm:text-6xl">
                $149
              </span>
              <span className="text-muted-foreground">one-time</span>
            </div>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              no subscriptions. no seat limits. unlimited projects.
            </p>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <Button asChild size="lg" className="mt-10 w-full rounded-full">
              <Link href="#">get reframe — $149</Link>
            </Button>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-accent" />
              30-day money-back guarantee. no questions asked.
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
