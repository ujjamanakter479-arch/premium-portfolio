import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has moved.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-aurora-1 blur-3xl animate-drift" />
        <div className="absolute right-[10%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-aurora-2 blur-3xl animate-drift-reverse" />
      </div>

      <div className="glass-strong flex max-w-md flex-col items-center rounded-3xl p-10 text-center sm:p-12">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
          <Compass className="h-6 w-6 text-mint" />
        </div>

        <span className="text-xs uppercase tracking-[0.2em] text-mint">
          404 error
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Page not <span className="text-gradient">found.</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist, was moved, or
          the link may be out of date.
        </p>

        <Link href="/" className="mt-8 w-full">
          <Button variant="accent" size="lg" className="group w-full">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Back to homepage
          </Button>
        </Link>
      </div>
    </main>
  );
}
