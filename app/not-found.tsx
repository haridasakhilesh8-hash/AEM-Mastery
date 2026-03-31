import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Page not found</p>
        <h1 className="mt-4 font-display text-5xl text-slate-950">The AEM lesson you wanted is not here yet.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
          The requested page could not be found. You can return to the main learning paths or browse the topic library.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white">
            Back Home
          </Link>
          <Link href="/topics" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900">
            Browse Topics
          </Link>
        </div>
      </Container>
    </section>
  );
}
