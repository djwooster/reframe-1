import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";

const faqs = [
  {
    question: "is this a subscription?",
    answer:
      "no. $149 once. you own the code outright — no recurring fees, no license checks phoning home, no \"seats\" to manage.",
  },
  {
    question: "what's actually in the box?",
    answer:
      "a next.js app router project pre-wired with supabase auth, a postgres schema with rls policies, stripe billing (checkout, customer portal, webhooks), a multi-step onboarding flow, and a shadcn/ui component library — plus a claude.md with conventions so claude code can extend it confidently.",
  },
  {
    question: "do i need to already know supabase and stripe?",
    answer:
      "it helps, but it's not required. reframe handles the wiring between them — you mostly add api keys and describe what you want to claude code.",
  },
  {
    question: "can i use this for client projects?",
    answer:
      "yes. build and ship as many products as you like, for yourself or for clients. the one thing we ask is that you don't resell reframe itself as a boilerplate.",
  },
  {
    question: "what if claude code isn't part of my workflow?",
    answer:
      "reframe works fine without it — it's a normal, well-organized next.js codebase. the claude code conventions are a bonus, not a dependency.",
  },
  {
    question: "do you offer refunds?",
    answer:
      "yes — 30 days, no questions asked. email us and we'll refund you, no forms or exit surveys involved.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="border-t border-border py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="faq"
            title="questions, answered plainly."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <Accordion
            type="single"
            collapsible
            className="mx-auto mt-12 max-w-2xl"
          >
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger className="text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}
