import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { usePageMotion } from "../hooks/usePageMotion";
import { Arrow, Asterisk, Marker } from "../components/Icons";
import { RotatingBadge } from "../components/RotatingBadge";
import { useCurrentTime } from "../lib/smoothScroll";

type FormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const projectTypes = ["Experience", "Identity", "Spatial", "Film", "Something else"];
const budgets = ["< 50k", "50–100k", "100–250k", "250k+", "Let's talk"];

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: "Experience",
  budget: "50–100k",
  message: "",
};

interface FieldProps {
  label: string;
  name: keyof FormState;
  value: string;
  placeholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
}

function Field({
  label,
  name,
  value,
  placeholder,
  onChange,
  error,
  type = "text",
  textarea = false,
  autoComplete,
}: FieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="relative">
      <div className="mb-1 flex items-baseline justify-between">
        <label htmlFor={name} className="mono-label text-ink/45">
          {label}
        </label>
        {error ? (
          <span id={errorId} className="mono-small text-[0.68rem] text-[#b02608]" role="alert">
            {error}
          </span>
        ) : null}
      </div>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="min-h-32 w-full resize-none border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-[clamp(1.05rem,1.6vw,1.35rem)] leading-[1.45] tracking-[-0.025em] text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="w-full rounded-none border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-[clamp(1.05rem,1.6vw,1.35rem)] tracking-[-0.025em] text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
        />
      )}
    </div>
  );
}

export function Contact() {
  const pageRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "done" | "error">("idle");
  const losAngeles = useCurrentTime("America/Los_Angeles");
  const berlin = useCurrentTime("Europe/Berlin");

  usePageMotion(pageRef);

  useEffect(() => {
    if (!submitted) return;
    successRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  const update = (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const selectChip = (field: "projectType" | "budget", value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const buildMessage = () =>
    [
      `New project enquiry from ${form.name}`,
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company: ${form.company || "—"}`,
      `Project type: ${form.projectType}`,
      `Budget: ${form.budget}`,
      "",
      "The idea:",
      form.message,
    ].join("\n");

  const getMailto = () => {
    const subject = `Project enquiry — ${form.name} / ${form.projectType}`;
    return `mailto:hello@noema.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please add your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "A valid email, please";
    if (form.message.trim().length < 10) nextErrors.message = "A little more context, if you can";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0];
      requestAnimationFrame(() => document.getElementById(firstInvalid)?.focus());
      return;
    }

    setSubmitted(true);
    setCopyState("idle");
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopyState("done");
      window.setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div ref={pageRef}>
      <section className="relative overflow-hidden bg-ink pt-28 text-paper sm:pt-36" aria-labelledby="contact-heading">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 left-[25%] w-px bg-paper/[0.04]" />
          <div className="absolute inset-y-0 left-[75%] w-px bg-paper/[0.04]" />
          <div className="absolute inset-x-0 top-[62%] h-px bg-paper/[0.04]" />
          <div className="absolute right-[-8vw] top-[8%] h-[40vw] w-[40vw] rounded-full bg-signal/[0.035] blur-[80px]" />
        </div>

        <div className="relative edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/30">NOEMA®</span>
              <span className="h-2.5 w-px bg-paper/20" />
              <span className="mono-label">Contact / New business</span>
            </div>
            <span className="mono-label text-paper/35">Replies within two working days</span>
          </div>

          <div className="grid gap-10 pb-14 pt-12 md:grid-cols-12 md:items-end md:pb-20 md:pt-16">
            <div className="md:col-span-9">
              <div className="mb-7 flex items-center gap-3" data-reveal>
                <Marker className="h-2 w-2 text-signal" />
                <span className="mono-label text-paper/45">Start an honest conversation</span>
              </div>
              <h1
                id="contact-heading"
                aria-label="Tell us what keeps you awake."
                data-line-reveal
                className="display-tight text-[clamp(3.1rem,10.8vw,11.5rem)]"
              >
                <span className="line-mask">
                  <span className="line-inner">Tell us what</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">keeps you</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">
                    awake<span className="text-signal">.</span>
                  </span>
                </span>
              </h1>
            </div>
            <div className="md:col-span-3 md:pb-3" data-reveal>
              <p className="max-w-xs text-[0.95rem] leading-[1.65] text-paper/55">
                A half-formed thought is more than enough to begin. Tell us what you&apos;re
                circling, what feels stuck and what you wish existed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-[clamp(5rem,9vw,9rem)] pt-[clamp(4rem,7vw,7rem)] text-ink" aria-label="Project enquiry">
        <div className="edge">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label text-ink/35">The details</p>

                <div className="mt-8 grid gap-8 border-t border-line-light pt-6 sm:grid-cols-2 lg:grid-cols-1">
                  <div>
                    <p className="mono-label mb-2 text-ink/35">New business</p>
                    <a
                      href="mailto:hello@noema.studio"
                      data-cursor="Email us"
                      className="link-line text-[clamp(1.05rem,1.6vw,1.3rem)] tracking-[-0.035em]"
                    >
                      hello@noema.studio
                    </a>
                  </div>
                  <div>
                    <p className="mono-label mb-2 text-ink/35">Los Angeles</p>
                    <p className="text-[0.9rem] leading-[1.65] text-ink/60">
                      Echo Park
                      <br />
                      Los Angeles, CA
                      <br />
                      <span className="mono-small mt-1 inline-block text-ink/35">{losAngeles} PST</span>
                    </p>
                  </div>
                  <div>
                    <p className="mono-label mb-2 text-ink/35">Berlin</p>
                    <p className="text-[0.9rem] leading-[1.65] text-ink/60">
                      Kreuzberg
                      <br />
                      Berlin, DE
                      <br />
                      <span className="mono-small mt-1 inline-block text-ink/35">{berlin} CET</span>
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-line-light pt-6">
                  <p className="mono-label mb-3 text-ink/35">Follow along</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {["Instagram", "Are.na", "Vimeo"].map((social) => (
                      <a
                        key={social}
                        href={
                          social === "Instagram"
                            ? "https://www.instagram.com/"
                            : social === "Vimeo"
                              ? "https://vimeo.com/"
                              : "https://www.are.na/"
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="mono-label link-line text-ink/55 hover:text-ink"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="relative mt-12 hidden h-36 w-36 lg:block">
                  <RotatingBadge
                    id="contact-badge"
                    text="NO FORM FIELDS · NO FUNNELS · JUST A CONVERSATION · "
                    className="h-full w-full text-ink/40"
                  >
                    <Asterisk className="h-7 w-7 text-ink" />
                  </RotatingBadge>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              {submitted ? (
                <div className="border-t border-line-light pt-7" role="status" aria-live="polite">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="mono-label text-ink/35">Brief captured</p>
                      <h2
                        ref={successRef}
                        tabIndex={-1}
                        className="mt-4 text-[clamp(2rem,4vw,3.8rem)] font-medium leading-[0.98] tracking-[-0.05em] focus:outline-none"
                      >
                        Your idea is ready{" "}
                        <br />
                        to <span className="serif lowercase">travel.</span>
                      </h2>
                    </div>
                    <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-signal">
                      <Arrow className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-6 max-w-lg text-[0.95rem] leading-[1.65] text-ink/55">
                    This site is front-end only, so your brief has been prepared as an email.
                    Open it in your mail app or copy it to send however you like.
                  </p>

                  <div className="mt-9 flex flex-col gap-3 border-t border-line-light pt-6 sm:flex-row">
                    <a
                      href={getMailto()}
                      className="group flex items-center justify-between gap-6 rounded-full bg-ink px-6 py-4 text-paper transition-colors duration-300 hover:bg-ink-soft sm:flex-1"
                      data-cursor="Open email"
                    >
                      <span className="mono-label">Open email draft</span>
                      <Arrow className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                    <button
                      type="button"
                      onClick={copyBrief}
                      className="flex items-center justify-between gap-6 rounded-full border border-ink/20 px-6 py-4 transition-colors hover:border-ink sm:flex-1"
                    >
                      <span className="mono-label">
                        {copyState === "done"
                          ? "Brief copied"
                          : copyState === "error"
                            ? "Copy failed — try again"
                            : "Copy the brief"}
                      </span>
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
                    </button>
                    <span className="sr-only" aria-live="polite">
                      {copyState === "done"
                        ? "Brief copied to clipboard"
                        : copyState === "error"
                          ? "Copy failed. Please try again."
                          : ""}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(initialForm);
                      setCopyState("idle");
                    }}
                    className="mono-label link-line mt-7 inline-block text-ink/45 hover:text-ink"
                  >
                    Start over
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="border-t border-line-light pt-7">
                  <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                    <Field
                      label="Your name *"
                      name="name"
                      value={form.name}
                      placeholder="Alex Rivera"
                      onChange={update("name")}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <Field
                      label="Email *"
                      name="email"
                      value={form.email}
                      placeholder="alex@studio.com"
                      onChange={update("email")}
                      error={errors.email}
                      type="email"
                      autoComplete="email"
                    />
                    <Field
                      label="Company / organisation"
                      name="company"
                      value={form.company}
                      placeholder="Independent, or not"
                      onChange={update("company")}
                      autoComplete="organization"
                    />
                    <fieldset className="min-w-0 border-0 p-0">
                      <legend className="mono-label mb-4 block text-ink/45">Project type</legend>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => selectChip("projectType", type)}
                            aria-pressed={form.projectType === type}
                            data-cursor="Choose"
                            className={`rounded-full border px-3.5 py-2 text-[0.72rem] transition-colors duration-300 ${
                              form.projectType === type
                                ? "border-ink bg-ink text-paper"
                                : "border-ink/20 text-ink/55 hover:border-ink/50"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  <fieldset className="mt-9 min-w-0 border-0 p-0">
                    <legend className="mono-label mb-4 block text-ink/45">
                      Approximate budget
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => selectChip("budget", budget)}
                          aria-pressed={form.budget === budget}
                          data-cursor="Choose"
                          className={`rounded-full border px-3.5 py-2 text-[0.72rem] transition-colors duration-300 ${
                            form.budget === budget
                              ? "border-ink bg-signal text-ink"
                              : "border-ink/20 text-ink/55 hover:border-ink/50"
                          }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-9">
                    <Field
                      label="The idea *"
                      name="message"
                      value={form.message}
                      placeholder="What are you imagining? What's the feeling you're after? Don't overthink it."
                      onChange={update("message")}
                      error={errors.message}
                      textarea
                    />
                  </div>

                  <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-line-light pt-6 sm:flex-row sm:items-center">
                    <p className="max-w-[17rem] text-[0.78rem] leading-[1.6] text-ink/40">
                      No forms disappear into a void here. This opens a draft in your own email
                      app.
                    </p>
                    <button
                      type="submit"
                      data-cursor="Send brief"
                      className="group flex w-full items-center justify-between gap-8 rounded-full bg-ink px-6 py-4 text-paper transition-colors duration-300 hover:bg-ink-soft sm:w-auto"
                    >
                      <span className="mono-label">Send the brief</span>
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-signal text-ink transition-transform duration-500 group-hover:rotate-45">
                        <Arrow className="h-3 w-3" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-signal text-ink">
        <div className="edge flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <p className="text-[clamp(1.1rem,2vw,1.5rem)] tracking-[-0.035em]">
            Prefer a proper conversation? <span className="serif lowercase">Even better.</span>
          </p>
          <a
            href="mailto:hello@noema.studio"
            className="group flex items-center gap-3"
            data-cursor="Email us"
          >
            <span className="mono-label">hello@noema.studio</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/30 transition-colors group-hover:bg-ink group-hover:text-signal">
              <Arrow className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
