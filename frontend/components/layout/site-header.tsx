import Link from "next/link";
import { ModeToggle } from "@/components/layout/mode-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-border/60">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            tdd
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/alumnos" className="transition-colors hover:text-foreground">
              Alumnos
            </Link>
          </nav>
        </div>
        <ModeToggle />
      </div>
    </header>
  );
}
