import { Badge } from "@/components/ui/badge";
import { StatusCard } from "@/features/status/components/status-card";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-8 px-6 py-16">
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Next.js 16</Badge>
          <Badge variant="outline">React 19</Badge>
          <Badge variant="secondary">TypeScript</Badge>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Foundation ready.
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Routing, UI primitives, server state, client state, validation,
          Supabase clients and tests live in separate layers.
        </p>
      </section>

      <StatusCard />
    </main>
  );
}
