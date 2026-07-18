"use client";

import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to your monitoring service of choice here.
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-aurora-1 blur-3xl animate-drift" />
      </div>

      <div className="glass-strong flex max-w-md flex-col items-center rounded-3xl p-10 text-center sm:p-12">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
          <TriangleAlert className="h-6 w-6 text-mint" />
        </div>

        <span className="text-xs uppercase tracking-[0.2em] text-mint">
          Something went wrong
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          An unexpected <span className="text-gradient">error.</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Sorry about that — please try again. If the problem keeps
          happening, come back a little later.
        </p>

        <Button
          variant="accent"
          size="lg"
          className="group mt-8 w-full"
          onClick={() => reset()}
        >
          <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
          Try again
        </Button>
      </div>
    </main>
  );
}
