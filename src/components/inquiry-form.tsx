"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { hotel } from "@/lib/content";

export default function InquiryForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(`Booking enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${hotel.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-2">
          <span className="label text-ink-soft/70">Name</span>
          <input
            name="name"
            type="text"
            required
            className="border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-amber-500"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="label text-ink-soft/70">Email</span>
          <input
            name="email"
            type="email"
            required
            className="border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-amber-500"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="label text-ink-soft/70">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Dates, number of guests, and anything else we should know"
          className="border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-amber-500"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 border border-ink bg-ink px-7 py-3 text-sm tracking-wide text-sand hover:bg-amber-600 hover:border-amber-600 transition-colors cursor-pointer self-start"
      >
        Send Enquiry <Send size={15} />
      </button>
      {sent && (
        <p className="text-sm text-ocean-500">
          Opening your email client to send the enquiry to our team.
        </p>
      )}
    </form>
  );
}
