"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

import { cn } from "@/lib/utils";
import { useCountUp } from "@/hooks/use-count-up";

const bars = [38, 52, 46, 64, 58, 74, 68, 86, 80, 100];

const activity = [
  { initials: "sc", name: "sara chen", action: "upgraded to pro", time: "2m ago" },
  { initials: "mw", name: "marcus webb", action: "completed onboarding", time: "14m ago" },
  { initials: "dp", name: "devin park", action: "added payment method", time: "1h ago" },
];

export function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const mrr = useCountUp(12480, inView);
  const users = useCountUp(1204, inView);
  const churn = useCountUp(2.1, inView, 1);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-border bg-background"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="text-foreground">overview</span>
          <span className="hidden text-muted-foreground sm:inline">users</span>
          <span className="hidden text-muted-foreground sm:inline">billing</span>
          <span className="hidden text-muted-foreground sm:inline">settings</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          acme.app — production
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
        <div className="p-4 sm:p-6">
          <p className="text-xs text-muted-foreground">monthly recurring revenue</p>
          <p className="mt-2 font-mono text-xl font-medium tabular-nums sm:text-3xl">
            ${mrr}
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-xs text-muted-foreground">active users</p>
          <p className="mt-2 font-mono text-xl font-medium tabular-nums sm:text-3xl">
            {users}
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-xs text-muted-foreground">churn</p>
          <p className="mt-2 font-mono text-xl font-medium tabular-nums sm:text-3xl">
            {churn}%
          </p>
        </div>
      </div>

      <div className="flex h-32 items-end gap-1.5 p-4 sm:h-40 sm:gap-2 sm:p-6">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={inView ? { height: `${h}%` } : {}}
            transition={{
              duration: 0.6,
              delay: 0.04 * i,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "flex-1 rounded-sm",
              i === bars.length - 1 ? "bg-accent" : "bg-muted"
            )}
          />
        ))}
      </div>

      <div className="divide-y divide-border border-t border-border">
        {activity.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between px-4 py-3 sm:px-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs font-medium uppercase">
                {item.initials}
              </span>
              <div>
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.action}</p>
              </div>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
