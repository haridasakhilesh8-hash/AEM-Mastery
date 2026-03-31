"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Name
          <input
            type="text"
            required
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            required
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </label>
      </div>

      <label className="mt-4 block space-y-2 text-sm font-medium text-slate-700">
        Topic of interest
        <input
          type="text"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          placeholder="Authoring, development, Cloud Manager, headless AEM..."
        />
      </label>

      <label className="mt-4 block space-y-2 text-sm font-medium text-slate-700">
        Message
        <textarea
          rows={5}
          className="w-full rounded-[1.5rem] border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          placeholder="Tell us what you want to learn or build next."
        />
      </label>

      <button
        type="submit"
        className="mt-6 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-500"
      >
        Send Message
      </button>

      {sent ? (
        <p className="mt-4 text-sm font-medium text-emerald-700">
          Your message has been captured in the UI. This demo does not send to a backend yet.
        </p>
      ) : null}
    </form>
  );
}
