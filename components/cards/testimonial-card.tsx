import type { Testimonial } from "@/types/content";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
      <p className="text-base leading-8 text-slate-200">"{testimonial.quote}"</p>
      <div className="mt-6">
        <p className="font-semibold text-white">{testimonial.name}</p>
        <p className="text-sm text-slate-400">{testimonial.role}</p>
      </div>
    </article>
  );
}
