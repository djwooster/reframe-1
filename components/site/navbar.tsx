import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";

const links = [
  { href: "#stack", label: "stack" },
  { href: "#how-it-works", label: "how it works" },
  { href: "#pricing", label: "pricing" },
  { href: "#faq", label: "faq" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="#top" className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-accent">
            <span className="h-2 w-2 rounded-[2px] bg-accent-foreground" />
          </span>
          <span className="text-base font-semibold tracking-tight">
            reframe
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild size="sm" className="rounded-full px-4">
          <Link href="#pricing">get reframe</Link>
        </Button>
      </Container>
    </header>
  );
}
