const items = [
  "supabase auth",
  "stripe billing",
  "onboarding flow",
  "dashboard ui kit",
  "email templates",
  "admin panel",
  "rate limiting",
  "typed api routes",
  "postgres + rls",
  "claude code ready",
];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border bg-foreground py-4">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-8 pr-8 font-mono text-sm text-background"
          >
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 whitespace-nowrap"
              >
                {item}
                <span className="text-accent">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
