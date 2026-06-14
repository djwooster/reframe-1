import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";

export function CTA() {
  return (
    <section className="border-t border-border bg-foreground py-20 text-background sm:py-28">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            stop scaffolding. start shipping.
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-4 max-w-xl text-background/70">
            reframe is ready when you are. clone it, point claude code at it,
            and have a working saas before the day is.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-background px-6 text-foreground hover:bg-background/90"
            >
              <Link href="#pricing">
                get reframe — $149
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-background/20 bg-transparent px-6 hover:bg-background/10"
            >
              <Link href="#faq">read the faq</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
