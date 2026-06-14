import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";

const steps = [
  {
    number: "01",
    title: "clone the repo",
    description:
      "one command. zero config files to hunt down, no half-finished setup wizard waiting to break.",
    code: "git clone reframe.git my-saas && cd my-saas && npm install",
  },
  {
    number: "02",
    title: "drop in your keys",
    description:
      "add your supabase and stripe credentials to .env.local. reframe wires up auth, billing, and webhooks for you.",
    code: "cp .env.local.example .env.local",
  },
  {
    number: "03",
    title: "brief claude code",
    description:
      "describe what you're building. claude code reads the included patterns and scaffolds your schema, routes, and ui to match.",
    code: 'claude "add a workspace settings page"',
  },
  {
    number: "04",
    title: "ship it",
    description:
      "push to your favorite host. you've got working auth, billing, and onboarding before your coffee's cold.",
    code: "git push origin main",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="how it works"
            title="from empty folder to running saas."
            description="four steps. no yak-shaving, no afternoon lost to provider dashboards."
          />
        </Reveal>

        <div className="mt-16">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.06}>
              <div className="flex flex-col gap-6 border-t border-border py-10 first:border-t-0 first:pt-0 sm:flex-row sm:items-start sm:gap-12">
                <span className="font-mono text-sm text-muted-foreground sm:w-12 sm:shrink-0">
                  {step.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-xl font-medium sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                <div className="sm:w-96 sm:shrink-0">
                  <div className="rounded-lg border border-border bg-muted px-4 py-3 font-mono text-xs text-muted-foreground">
                    <span className="text-accent">$</span> {step.code}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
