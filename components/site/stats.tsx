"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { useCountUp } from "@/hooks/use-count-up";

interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const stats: Stat[] = [
  { value: 47, suffix: " sec", label: "from npm install to a running app" },
  { value: 12, suffix: "k+", label: "lines of production-ready code" },
  { value: 1, label: "command to bootstrap the whole stack" },
  { value: 149, prefix: "$", label: "one-time. no subscriptions, ever." },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="border-b border-border py-16 sm:py-20">
      <Container>
        <div
          ref={ref}
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-border"
        >
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.06}
              className="sm:px-8 sm:first:pl-0 sm:last:pr-0"
            >
              <StatItem stat={stat} inView={inView} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function StatItem({ stat, inView }: { stat: Stat; inView: boolean }) {
  const count = useCountUp(stat.value, inView);

  return (
    <div>
      <p className="font-mono text-4xl font-medium tracking-tight sm:text-5xl">
        {stat.prefix}
        {count}
        {stat.suffix}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{stat.label}</p>
    </div>
  );
}
