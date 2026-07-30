"use client";

import Image from "next/image";
import { useState } from "react";
import { submitBooking, type BookingPayload } from "@/lib/hooks";
import { ArrowRightIcon } from "./icons";

const EVENT_TYPES = [
  "Wedding",
  "Debut",
  "Birthday",
  "Christening",
  "Corporate",
  "Other",
];

const emptyForm: BookingPayload = {
  name: "",
  eventType: "",
  eventDate: "",
  location: "",
  message: "",
};

export function BookingSection() {
  const [form, setForm] = useState<BookingPayload>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const update = (key: keyof BookingPayload, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await submitBooking(form);
      setStatus("success");
      setFeedback(res.message);
      setForm(emptyForm);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0e0e0e]">
      <div className="absolute inset-y-0 right-0 hidden w-1/3 lg:block">
        <Image
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80"
          alt="Professional camera"
          fill
          sizes="33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e] via-[#0e0e0e]/70 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
            Let&apos;s Create Beautiful Memories
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Book Your Event With Us
          </h2>
          <p className="mt-3 text-sm text-white/60">
            We&apos;d love to be part of your special day.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Field label="Your Name">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Enter your name"
                  className="form-input"
                />
              </Field>
              <Field label="Event Type">
                <select
                  required
                  value={form.eventType}
                  onChange={(e) => update("eventType", e.target.value)}
                  className="form-input"
                >
                  <option value="" disabled>
                    Select event type
                  </option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Event Date">
                <input
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => update("eventDate", e.target.value)}
                  className="form-input"
                />
              </Field>
              <Field label="Location">
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="Enter location"
                  className="form-input"
                />
              </Field>
            </div>

            <Field label="Message">
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Tell us about your event..."
                className="form-input resize-none"
              />
            </Field>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:scale-[1.03] hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Book Consultation"}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              {feedback && (
                <p
                  className={`text-sm ${
                    status === "error" ? "text-red-400" : "text-emerald-400"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wide text-white/60">
        {label}
      </span>
      {children}
    </label>
  );
}
