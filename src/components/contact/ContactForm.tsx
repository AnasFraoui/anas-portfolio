"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Check, Send } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

type Fields = "name" | "email" | "subject" | "message";
type Status = "idle" | "sending" | "success" | "error";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "73d9a60e-1a63-4d9e-8e81-1dbd37283cdd";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Formulaire de contact envoyé via Web3Forms (gratuit, sans serveur).
 * Pour changer de service, il suffit de modifier la fonction `send`.
 */
export function ContactForm({ t }: { t: Dictionary["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});

  function validate(data: FormData) {
    const e: Partial<Record<Fields, string>> = {};
    (["name", "email", "subject", "message"] as Fields[]).forEach((f) => {
      if (!String(data.get(f) ?? "").trim()) e[f] = t.required;
    });
    const email = String(data.get("email") ?? "").trim();
    if (email && !EMAIL_RE.test(email)) e.email = t.invalidEmail;
    return e;
  }

  async function send(data: FormData) {
    data.append("access_key", ACCESS_KEY);
    data.append("from_name", "Portfolio");
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message ?? "Request failed");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Anti-spam : champ caché rempli = robot
    if (data.get("botcheck")) return;

    const v = validate(data);
    setErrors(v);
    if (Object.keys(v).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await send(data);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = (name: Fields, label: string, props: Record<string, unknown> = {}, textarea = false) => {
    const err = errors[name];
    const common = {
      id: name,
      name,
      "aria-invalid": Boolean(err),
      "aria-describedby": err ? `${name}-error` : undefined,
      onChange: () => err && setErrors((x) => ({ ...x, [name]: undefined })),
      className: `peer w-full border-0 border-b bg-transparent px-0 pt-7 pb-3 text-lg text-fg outline-none transition-colors placeholder:text-transparent focus:border-lime ${
        err ? "border-red-400" : "border-line-strong"
      }`,
      placeholder: label,
      ...props,
    };
    return (
      <div className="relative">
        {textarea ? <textarea rows={5} {...common} className={`${common.className} resize-y`} /> : <input {...common} />}
        <label
          htmlFor={name}
          className="label pointer-events-none absolute top-1 left-0 transition-colors peer-focus:text-lime-ink"
        >
          {label} *
        </label>
        {err && (
          <p id={`${name}-error`} className="mt-2 text-sm text-red-400">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {!ACCESS_KEY && (
        <p className="border border-dashed border-line-strong p-4 font-mono text-xs text-muted">{t.notConfigured}</p>
      )}
      <div className="grid gap-8 sm:grid-cols-2">
        {field("name", t.name, { autoComplete: "name", maxLength: 100 })}
        {field("email", t.email, { type: "email", autoComplete: "email", maxLength: 150 })}
      </div>
      {field("subject", t.subject, { maxLength: 150 })}
      {field("message", t.message, { maxLength: 5000 }, true)}

      {/* Honeypot invisible pour les humains */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending" || !ACCESS_KEY} className="btn btn-primary !px-8 !py-4 disabled:opacity-50">
          {status === "sending" ? t.sending : t.send}
          <Send className="size-4" />
        </button>
        <div aria-live="polite">
          {status === "success" && (
            <p className="flex items-center gap-2 font-semibold text-lime-ink">
              <Check className="size-4" />
              {t.success}
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 font-semibold text-red-400">
              <AlertCircle className="size-4" />
              {t.error}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
