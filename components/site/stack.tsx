import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";

const stack = [
  {
    name: "next.js",
    description: "app router, server components, and route handlers ready to extend.",
  },
  {
    name: "typescript",
    description: "strict mode on. no any types hiding in the boilerplate.",
  },
  {
    name: "tailwind css v4",
    description: "css-first config, your design tokens, no utility soup.",
  },
  {
    name: "shadcn/ui",
    description: "accessible components you actually own and can edit.",
  },
  {
    name: "supabase",
    description: "postgres, auth, storage, and row-level security from day one.",
  },
  {
    name: "stripe",
    description: "subscriptions, webhooks, and a customer portal, pre-wired.",
  },
  {
    name: "framer motion",
    description: "the micro-interactions already feel considered.",
  },
  {
    name: "claude code",
    description: "agent-ready file structure and conventions, baked in.",
  },
  {
    name: "vercel",
    description: "deploy-ready out of the box. zero extra config.",
  },
];

export function Stack() {
  return (
    <section id="stack" className="border-t border-border py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="the stack"
            title="modern, boring, and proven on purpose."
            description="every choice here has shipped to production a thousand times over. nothing experimental, nothing you'll need to rip out in six months."
          />
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item, i) => (
            <Reveal
              key={item.name}
              delay={(i % 3) * 0.05}
              className="bg-background p-6 transition-colors hover:bg-muted sm:p-8"
            >
              <p className="font-mono text-sm">{item.name}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
