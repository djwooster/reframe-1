import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { DashboardPreview } from "@/components/site/dashboard-preview";
import { Reveal } from "@/components/motion/reveal";

export function Hero() {
  return (
    <section id="top" className="pt-20 pb-24 sm:pt-28 sm:pb-32">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            new: claude code workflows included
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            ship your saas before lunch.
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            reframe is a $149 boilerplate you drop into an empty folder. point
            claude code at it and get production-ready auth, billing, and
            onboarding — the boring 80% of every saas, done before your
            coffee gets cold.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link href="#pricing">
                get reframe — $149
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
              <Link href="#stack">see what&apos;s inside</Link>
            </Button>
          </div>
        </Reveal>
      </Container>

      <Container className="mt-16 sm:mt-20">
        <Reveal delay={0.24} y={32}>
          <div className="relative">
            <DashboardPreview />
            <div className="absolute -top-12 -right-2 hidden -rotate-6 rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs shadow-sm sm:-right-6 sm:block">
              shipped in 47s
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
