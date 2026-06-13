"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Fields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(values: Fields): Errors {
    const e: Errors = {};
    if (values.name.trim().length < 2) e.name = "Vul je naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Vul een geldig e-mailadres in.";
    if (values.subject.trim().length < 2) e.subject = "Vul een onderwerp in.";
    if (values.message.trim().length < 10)
      e.message = "Vertel iets meer (minimaal 10 tekens).";
    return e;
  }

  function update(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    // Demo: hier zou het bericht naar de server gaan.
    setSent(true);
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-sage/30 bg-sage/[0.08] p-10 text-center"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage text-cream">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h2 className="mt-5 text-2xl font-bold text-forest">Bedankt voor je bericht!</h2>
        <p className="mx-auto mt-2 max-w-sm text-forest/70">
          We lezen elk bericht persoonlijk en proberen binnen een paar dagen te
          reageren.
        </p>
        <button
          onClick={() => {
            setFields(empty);
            setSent(false);
          }}
          className="focus-ring mt-6 rounded-full border border-forest/20 px-6 py-3 font-semibold text-forest transition-colors hover:bg-forest/5"
        >
          Nog een bericht sturen
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Naam"
          value={fields.name}
          onChange={(v) => update("name", v)}
          error={errors.name}
          autoComplete="name"
        />
        <Field
          id="email"
          label="E-mailadres"
          type="email"
          value={fields.email}
          onChange={(v) => update("email", v)}
          error={errors.email}
          autoComplete="email"
        />
      </div>
      <Field
        id="subject"
        label="Onderwerp"
        value={fields.subject}
        onChange={(v) => update("subject", v)}
        error={errors.subject}
      />
      <Field
        id="message"
        label="Bericht"
        value={fields.message}
        onChange={(v) => update("message", v)}
        error={errors.message}
        textarea
      />
      <button
        type="submit"
        className="focus-ring self-start rounded-full bg-forest px-8 py-4 font-semibold text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest/90 hover:shadow-soft-lg"
      >
        Verstuur bericht
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  textarea = false,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
}) {
  const base =
    "w-full rounded-2xl border bg-cream px-4 py-3.5 text-forest placeholder:text-forest/30 transition-colors focus:outline-none focus:ring-2 focus:ring-amber/40";
  const borderClass = error
    ? "border-amber-dark focus:border-amber-dark"
    : "border-forest/15 focus:border-sage";

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-forest">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          rows={6}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} ${borderClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} ${borderClass}`}
        />
      )}
      <AnimatePresence>
        {error && (
          <motion.span
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-amber-dark"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
