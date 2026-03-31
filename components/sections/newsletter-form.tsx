"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Join the community</p>
      <h3 className="mt-3 font-display text-3xl text-slate-950">Get fresh AEM learning notes and release insights.</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Receive curated topics, roadmap tips, and practical case-study updates designed for serious AEM learners.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="min-w-0 flex-1 rounded-full border border-slate-200 px-5 py-3.5 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
        />
        <button
          type="submit"
          className="rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-400"
        >
          Join Newsletter
        </button>
      </div>

      {submitted ? (
        <p className="mt-4 text-sm font-medium text-emerald-700">
          You are on the list. Expect practical AEM learning updates, not inbox noise.
        </p>
      ) : null}
    </form>
  );
}
