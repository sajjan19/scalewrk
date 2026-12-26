"use client";

import { createContext, useContext, useId, useRef, useState, type DragEvent, type FormEvent, type ReactNode } from "react";
import { Paperclip, Send, X } from "lucide-react";
import { isSet, site } from "@/content/site";

type Errors = Record<string, string>;

// The message for each field that needs fixing, by field name
const FormErrors = createContext<Errors>({});

const MAX_FILE = 10 * 1024 * 1024;
const TOO_BIG = "That file is over 10 MB. Try a smaller PDF, or share a link instead.";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

// Uses the browser's own checks (required, type, pattern) but shows our message under the field.
// Each field carries its message in data-error.
function findErrors(form: HTMLFormElement) {
  const errors: Errors = {};
  let first: Control | undefined;
  for (const el of form.querySelectorAll<Control>("[data-error]")) {
    if (el.validity.valid && !(el.required && !el.value.trim())) continue;
    errors[el.name] = el.dataset.error!;
    first ??= el;
  }
  return { errors, first };
}

/*
  Sends a form to Formspree (or any service that accepts a POST and replies with JSON).
  Endpoints live in src/content/site.ts → forms.
*/
export function Form({
  endpoint,
  subject,
  submitLabel,
  successTitle,
  successBody,
  children,
}: {
  endpoint: string;
  subject: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  children: ReactNode;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = findErrors(form);
    setErrors(found.errors);
    if (found.first) {
      setStatus("idle");
      found.first.focus();
      return;
    }
    if (!isSet(endpoint)) {
      setStatus("error");
      setError(`This form isn't connected yet. Email us at ${site.email} instead.`);
      return;
    }
    const data = new FormData(form);
    // People can leave out https://, but we want a link we can click
    for (const el of form.querySelectorAll<HTMLInputElement>("[data-link]")) {
      const link = el.value.trim();
      if (link) data.set(el.name, /^https?:\/\//i.test(link) ? link : `https://${link}`);
    }
    const tooBig = [...data.values()].some((v) => v instanceof File && v.size > MAX_FILE);
    if (tooBig) {
      setStatus("error");
      setError(TOO_BIG);
      return;
    }
    // Don't send an empty file field (some form services reject it)
    for (const [key, v] of [...data.entries()]) {
      if (v instanceof File && v.size === 0) data.delete(key);
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(`Something went wrong sending the form. Try again, or email us at ${site.email}.`);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-mist p-8">
        <p className="text-xl font-semibold">{successTitle}</p>
        <p className="mt-2 leading-relaxed text-body">{successBody}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      // Fixing a field clears its message
      onChange={(e) => {
        const { name } = e.target as unknown as Control;
        if (errors[name]) setErrors((all) => ({ ...all, [name]: "" }));
      }}
      className="space-y-5"
      encType="multipart/form-data"
      noValidate
    >
      <input type="hidden" name="_subject" value={subject} />
      {/* Spam trap: real people never see or fill this */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <FormErrors.Provider value={errors}>{children}</FormErrors.Provider>
      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn lift flex min-h-12 w-full items-center justify-center gap-2 rounded-xl btn-brand px-6 text-[15px] font-medium disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? (
          "Sending…"
        ) : (
          <>
            <Send className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}

const inputClass =
  "mt-2 block w-full rounded-xl border border-field bg-surface px-4 py-3 text-base text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 aria-invalid:border-error aria-invalid:focus:ring-error/20";

// "linkedin.com/in/name", with or without https://
const LINKEDIN = "\\s*([Hh][Tt][Tt][Pp][Ss]?://)?([\\w\\-]+\\.)?[Ll][Ii][Nn][Kk][Ee][Dd][Ii][Nn]\\.[Cc][Oo][Mm]/\\S+\\s*";
const EMAIL = "[^\\s@]+@[^\\s@]+\\.[^\\s@]+";

type FieldProps = {
  label: string;
  name: string;
  type?: "text" | "email" | "linkedin";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  error?: string; // what to say when the answer is missing or wrong
  suggestions?: string[]; // optional: shown as you type (you can still type anything)
};

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <span className="flex items-baseline justify-between gap-3 text-sm">
      <label htmlFor={htmlFor} className="font-medium">
        {children}
      </label>
      {/* Screen readers already hear "required" from the field itself */}
      <span className="flex-none text-muted" aria-hidden={required}>
        {required ? "Required" : "Optional"}
      </span>
    </span>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-error">
      {children}
    </p>
  );
}

// What every field shares: its id, its message and the link between the two
function useField(name: string, fallback: string, hint?: string) {
  const id = useId();
  const message = useContext(FormErrors)[name];
  const describedBy = [hint && `${id}-hint`, message && `${id}-error`].filter(Boolean).join(" ");
  return {
    id,
    message,
    control: {
      id,
      name,
      "data-error": fallback,
      "aria-invalid": message ? true : undefined,
      "aria-describedby": describedBy || undefined,
    },
  };
}

export function Field({ label, name, type = "text", required, placeholder, autoComplete, hint, error, suggestions }: FieldProps) {
  const fallback =
    type === "email"
      ? "Enter an email like name@example.com."
      : type === "linkedin"
        ? "Enter your LinkedIn link, like linkedin.com/in/yourname."
        : "Fill this in.";
  const { id, message, control } = useField(name, error ?? fallback, hint);
  const linkedin = type === "linkedin";
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        {...control}
        type={linkedin ? "text" : type}
        inputMode={linkedin ? "url" : undefined}
        autoCapitalize={linkedin ? "none" : undefined}
        spellCheck={linkedin ? false : undefined}
        data-link={linkedin || undefined}
        pattern={linkedin ? LINKEDIN : type === "email" ? EMAIL : undefined}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        list={suggestions ? `${name}-suggestions` : undefined}
        className={inputClass}
      />
      {suggestions && (
        <datalist id={`${name}-suggestions`}>
          {suggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      )}
      <ErrorText id={`${id}-error`}>{message}</ErrorText>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, name, required, placeholder, error = "Fill this in." }: FieldProps) {
  const { id, message, control } = useField(name, error);
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <textarea {...control} required={required} placeholder={placeholder} rows={4} className={inputClass} />
      <ErrorText id={`${id}-error`}>{message}</ErrorText>
    </div>
  );
}

export function Select({
  label,
  name,
  required,
  options,
  onChange,
  error = "Choose one.",
}: FieldProps & { options: string[]; onChange?: (value: string) => void }) {
  const { id, message, control } = useField(name, error);
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <select
        {...control}
        required={required}
        defaultValue=""
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className={`${inputClass} appearance-none`}
      >
        <option value="" disabled>
          Choose one
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ErrorText id={`${id}-error`}>{message}</ErrorText>
    </div>
  );
}

export function Checkbox({ label, name }: { label: string; name: string }) {
  return (
    <label className="flex items-start gap-3 text-[15px] leading-relaxed text-body">
      <input
        type="checkbox"
        name={name}
        value="Yes"
        className="mt-1 h-5 w-5 flex-none rounded border-line accent-[var(--color-brand)]"
      />
      <span>{label}</span>
    </label>
  );
}

// accept is a list of file endings, like ".pdf,.doc,.docx"
export function FileField({ label, name, accept, hint }: { label: string; name: string; accept: string; hint?: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  // Keeps a good file in the input (so it's sent with the form) and empties the input otherwise
  function check() {
    const el = input.current!;
    const file = el.files?.[0];
    const rightType = file && accept.split(",").some((end) => file.name.toLowerCase().endsWith(end));
    const problem = !file ? "" : !rightType ? "Choose a PDF or Word file." : file.size > MAX_FILE ? TOO_BIG : "";
    if (problem) el.value = "";
    setError(problem);
    setFileName(file && !problem ? file.name : "");
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    if (!e.dataTransfer.files.length) return;
    // One file only, even if several are dropped
    const one = new DataTransfer();
    one.items.add(e.dataTransfer.files[0]);
    input.current!.files = one.files;
    check();
  }

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={onDrop}
        className={`relative mt-2 flex items-center rounded-xl border border-dashed transition hover:border-brand has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/40 ${
          dragging ? "border-brand bg-brand-soft" : error ? "border-error bg-mist" : "border-field bg-mist"
        }`}
      >
        {/* Custom "Choose file" button (the browser's own button can't show an icon) */}
        <label
          htmlFor={id}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-4 py-4 [&:hover>span:first-child]:-translate-y-0.5 [&>span:first-child]:transition-transform"
        >
          <span className="inline-flex flex-none items-center gap-2 rounded-lg btn-brand px-4 py-2 text-sm font-medium" aria-hidden="true">
            <Paperclip className="h-4 w-4" strokeWidth={1.75} />
            Choose file
          </span>
          <span className="min-w-0 truncate text-sm text-body">
            {fileName || (
              <>
                <span className="hidden sm:inline">or drop it here</span>
                <span className="sm:hidden">No file chosen</span>
              </>
            )}
          </span>
        </label>
        <input
          ref={input}
          id={id}
          type="file"
          name={name}
          accept={accept}
          className="sr-only"
          aria-invalid={error ? true : undefined}
          aria-describedby={[error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined}
          onChange={check}
        />
        {fileName && (
          <button
            type="button"
            aria-label={`Remove ${fileName}`}
            onClick={() => {
              input.current!.value = "";
              check();
              input.current!.focus();
            }}
            className="mr-2 flex h-11 w-11 flex-none items-center justify-center rounded-lg text-muted transition hover:text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>
      <div role="alert">
        <ErrorText id={`${id}-error`}>{error}</ErrorText>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
