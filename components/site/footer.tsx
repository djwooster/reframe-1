import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/site/container";

const columns = [
  {
    title: "product",
    links: [
      { label: "the stack", href: "#stack" },
      { label: "how it works", href: "#how-it-works" },
      { label: "pricing", href: "#pricing" },
      { label: "faq", href: "#faq" },
    ],
  },
  {
    title: "resources",
    links: [
      { label: "documentation", href: "#" },
      { label: "changelog", href: "#" },
      { label: "github", href: "#" },
    ],
  },
  {
    title: "legal",
    links: [
      { label: "terms", href: "#" },
      { label: "privacy", href: "#" },
      { label: "refund policy", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <Link href="#top" className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-accent">
                <span className="h-2 w-2 rounded-[2px] bg-accent-foreground" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                reframe
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              a $149 saas boilerplate for developers who&apos;d rather ship
              than scaffold.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-16">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-medium">{column.title}</p>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 reframe. all rights reserved.</p>
          <p className="font-mono text-xs">built to be replaced by your own readme.</p>
        </div>
      </Container>
    </footer>
  );
}
