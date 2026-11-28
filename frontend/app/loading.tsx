import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="h-32 w-full" />
    </main>
  );
}
