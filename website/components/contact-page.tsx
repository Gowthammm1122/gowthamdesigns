'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import FloatingNavbar from './annnimate/floating-navbar/floating-navbar';
import TextReveal from './annnimate/text-reveal/text-reveal';
import Footer from './Footer';
import { SITE_NAV_LINKS } from '@/data/works';

const STUDIO_EMAIL = 'siddarthgowtham7@gmail.com';

type FieldKey = 'name' | 'email' | 'message';
type FieldErrors = Partial<Record<FieldKey, string>>;

interface FormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(key: FieldKey, value: string): string | undefined {
  const trimmed = value.trim();
  if (key === 'name') {
    if (!trimmed) return 'Please share your name.';
    if (trimmed.length < 2) return 'Please enter at least 2 characters.';
  }
  if (key === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter a valid email address, like name@company.com.';
    }
  }
  if (key === 'message') {
    if (!trimmed) return 'Please write a short note about your project.';
    if (trimmed.length < 10) {
      return 'Add a few more details so I have enough context to reply.';
    }
  }
  return undefined;
}

export default function ContactPage() {
  const footerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const formId = useId();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [studioTime, setStudioTime] = useState('');

  useEffect(() => {
    const formatIst = () =>
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());

    const initTimer = window.setTimeout(() => {
      setStudioTime(formatIst());

      const params = new URLSearchParams(window.location.search);
      const refProject = params.get('project');
      if (refProject) {
        setForm((prev) =>
          prev.message
            ? prev
            : {
                ...prev,
                message: `Hi Gowtham, I saw ${refProject} and would love to discuss a new project.`,
              },
        );
      }
    }, 0);

    const interval = window.setInterval(() => {
      setStudioTime(formatIst());
    }, 30000);

    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, []);

  const handleTextChange =
    (field: FieldKey) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = e.target.value;
      setForm((prev) => ({ ...prev, [field]: nextValue }));

      if (errors[field]) {
        const nextError = validateField(field, nextValue);
        if (!nextError) {
          setErrors((prev) => {
            const copy = { ...prev };
            delete copy[field];
            return copy;
          });
        }
      }
    };

  const handleBlur = (field: FieldKey) => () => {
    const value = form[field];
    if (!value.trim() && !touched[field]) return;

    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextError = validateField(field, value);
    setErrors((prev) => {
      if (nextError) return { ...prev, [field]: nextError };
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopiedEmail(true);
      setStatusMessage(`Copied ${STUDIO_EMAIL} to clipboard.`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setStatusMessage(`Email: ${STUDIO_EMAIL}`);
    }
  };

  const formattedNote = [
    `From: ${form.name.trim()} (${form.email.trim()})`,
    '',
    form.message.trim(),
  ].join('\n');

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    `Project inquiry — ${form.name.trim() || 'New message'}`,
  )}&body=${encodeURIComponent(formattedNote)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedNote);
      setCopiedMessage(true);
      setStatusMessage('Note copied to clipboard.');
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setStatusMessage('Unable to access clipboard automatically.');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {};
    const nameError = validateField('name', form.name);
    const emailError = validateField('email', form.email);
    const messageError = validateField('message', form.message);

    if (nameError) nextErrors.name = nameError;
    if (emailError) nextErrors.email = emailError;
    if (messageError) nextErrors.message = messageError;

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('Please complete the highlighted fields.');
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitted(true);
    setStatusMessage('Note prepared. Send via email app or copy it below.');
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setTouched({});
    setStatusMessage('Form reset.');
  };

  return (
    <>
      <a className="skip_link" href="#main-content">
        Skip to main content
      </a>

      <FloatingNavbar
        threshold={80}
        duration={0.42}
        ease="annnimate"
        mode="toggle"
        offset={12}
        mark="G"
        wordmark="Gowtham"
        logoHref="/"
        links={SITE_NAV_LINKS}
        ctaLabel="Contact"
        ctaHref="/contact"
        heroTheme="light"
        hideStartRef={footerRef}
      />

      <main
        id="main-content"
        className="site_main bg-[var(--site-bg)] text-[var(--site-ink)]"
      >
        <section
          aria-labelledby="contact-hero-heading"
          className="px-[var(--site-margin)] pt-[clamp(8.5rem,14vw,11.5rem)] pb-[clamp(5rem,10vw,8.5rem)]"
        >
          <div className="mx-auto max-w-[1280px]">
            {/* Top Editorial Header */}
            <div className="max-w-[780px]">
              <TextReveal
                variant="inline"
                as="p"
                trigger="mount"
                type="words"
                stagger={0.04}
                duration={0.65}
                className="type-eyebrow mb-4 text-[var(--site-grey)]"
              >
                Start a conversation
              </TextReveal>

              <h1
                id="contact-hero-heading"
                className="font-serif text-[clamp(38px,4.6vw,74px)] leading-[0.98] font-normal tracking-[-0.03em] text-[var(--site-ink)]"
              >
                <TextReveal
                  variant="inline"
                  as="span"
                  trigger="mount"
                  type="words"
                  stagger={0.06}
                  delay={0.06}
                  duration={0.8}
                  className="block"
                >
                  Have an idea worth
                </TextReveal>
                <TextReveal
                  variant="inline"
                  as="span"
                  trigger="mount"
                  type="words"
                  stagger={0.06}
                  delay={0.18}
                  duration={0.8}
                  className="block text-[var(--site-muted)]"
                >
                  bringing online?
                </TextReveal>
              </h1>
            </div>

            {/* Asymmetric Two-Column Editorial Split */}
            <div className="mt-14 grid grid-cols-1 gap-14 border-t border-[var(--site-line)] pt-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Direct Contact & Studio Status */}
              <div className="flex flex-col justify-between gap-10 lg:col-span-4">
                <p className="type-body max-w-[34ch] text-[var(--site-grey)]">
                  Whether you are launching something new or rethinking an
                  existing site, send over a few lines. Every inquiry goes
                  straight to me—no middlemen or intake queues.
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="type-eyebrow text-[var(--site-grey)]">
                      Direct Email
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${STUDIO_EMAIL}`}
                        className="font-serif text-[clamp(1.25rem,1.6vw,1.5rem)] text-[var(--site-ink)] underline decoration-[var(--site-line)] underline-offset-6 transition-colors duration-200 hover:decoration-[var(--site-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-ink)]"
                      >
                        {STUDIO_EMAIL}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="cursor-pointer rounded-full border border-[var(--site-line)] px-3 py-1 text-[12px] font-medium text-[var(--site-grey)] transition-colors duration-200 hover:border-[var(--site-ink)] hover:text-[var(--site-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-ink)]"
                      >
                        {copiedEmail ? 'Copied ✓' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 border-t border-[var(--site-line)] pt-6">
                    <div>
                      <p className="type-eyebrow text-[var(--site-grey)]">
                        Availability
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-2 text-[14px] text-[var(--site-ink)]">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--site-accent,#33452d)]"
                        />
                        Open for Q1/Q2
                      </p>
                    </div>

                    <div>
                      <p className="type-eyebrow text-[var(--site-grey)]">
                        Local Time
                      </p>
                      <p className="mt-1.5 text-[14px] text-[var(--site-ink)] tabular-nums">
                        {studioTime ? `${studioTime} IST` : 'India · Remote'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Borderless Editorial Underline Form */}
              <div className="lg:col-span-7 lg:col-start-6">
                <div className="sr-only" role="status" aria-live="polite">
                  {statusMessage}
                </div>

                {submitted ? (
                  <div className="flex flex-col gap-6 rounded-[20px] border border-[var(--site-line)] bg-[var(--site-tile)] p-8 sm:p-10">
                    <div className="flex items-center justify-between gap-4 border-b border-[var(--site-line)] pb-4">
                      <p className="type-eyebrow text-[var(--site-accent,#33452d)]">
                        Note ready to send
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="cursor-pointer text-[13px] font-medium text-[var(--site-grey)] underline underline-offset-4 hover:text-[var(--site-ink)]"
                      >
                        Edit note
                      </button>
                    </div>

                    <div>
                      <h2 className="type-h2 text-[var(--site-ink)]">
                        Thanks, {form.name.trim()}.
                      </h2>
                      <p className="type-body mt-2 max-w-[44ch] text-[var(--site-grey)]">
                        Click below to open this pre-filled note in your mail
                        client, or copy it to paste anywhere.
                      </p>
                    </div>

                    <pre className="overflow-x-auto rounded-[12px] border border-[var(--site-line)] bg-[var(--site-bg)] p-5 font-sans text-[14px] leading-relaxed whitespace-pre-wrap text-[var(--site-ink)]">
                      {formattedNote}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={mailtoHref}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--site-ink)] px-6 text-[14px] font-medium text-[var(--site-fg)] transition-colors duration-200 hover:bg-[var(--site-accent,#33452d)] hover:text-[var(--site-on-accent)]"
                      >
                        <span>Open in email app</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex h-11 cursor-pointer items-center rounded-full border border-[var(--site-line)] px-6 text-[14px] font-medium text-[var(--site-ink)] transition-colors duration-200 hover:border-[var(--site-ink)]"
                      >
                        {copiedMessage ? 'Copied ✓' : 'Copy message'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    noValidate
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-9"
                  >
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      {/* Name */}
                      <div className="group flex flex-col">
                        <label
                          htmlFor={`${formId}-name`}
                          className="type-eyebrow text-[var(--site-grey)] transition-colors group-focus-within:text-[var(--site-ink)]"
                        >
                          01 / Your Name
                        </label>
                        <input
                          ref={nameRef}
                          id={`${formId}-name`}
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={form.name}
                          onChange={handleTextChange('name')}
                          onBlur={handleBlur('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? `${formId}-name-error` : undefined
                          }
                          placeholder="Jane Doe"
                          className={`mt-2 w-full border-b bg-transparent py-3 text-[17px] text-[var(--site-ink)] placeholder:text-[var(--site-muted)] focus:outline-none ${
                            errors.name
                              ? 'border-[#9e2a2b]'
                              : 'border-[var(--site-line)] focus:border-[var(--site-ink)]'
                          }`}
                        />
                        {errors.name ? (
                          <p
                            id={`${formId}-name-error`}
                            className="mt-2 text-[13px] text-[#9e2a2b]"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      {/* Email */}
                      <div className="group flex flex-col">
                        <label
                          htmlFor={`${formId}-email`}
                          className="type-eyebrow text-[var(--site-grey)] transition-colors group-focus-within:text-[var(--site-ink)]"
                        >
                          02 / Email Address
                        </label>
                        <input
                          ref={emailRef}
                          id={`${formId}-email`}
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          required
                          value={form.email}
                          onChange={handleTextChange('email')}
                          onBlur={handleBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? `${formId}-email-error` : undefined
                          }
                          placeholder="jane@company.com"
                          className={`mt-2 w-full border-b bg-transparent py-3 text-[17px] text-[var(--site-ink)] placeholder:text-[var(--site-muted)] focus:outline-none ${
                            errors.email
                              ? 'border-[#9e2a2b]'
                              : 'border-[var(--site-line)] focus:border-[var(--site-ink)]'
                          }`}
                        />
                        {errors.email ? (
                          <p
                            id={`${formId}-email-error`}
                            className="mt-2 text-[13px] text-[#9e2a2b]"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Project Note */}
                    <div className="group flex flex-col">
                      <label
                        htmlFor={`${formId}-message`}
                        className="type-eyebrow text-[var(--site-grey)] transition-colors group-focus-within:text-[var(--site-ink)]"
                      >
                        03 / Tell me about the project
                      </label>
                      <textarea
                        ref={messageRef}
                        id={`${formId}-message`}
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={handleTextChange('message')}
                        onBlur={handleBlur('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? `${formId}-message-error` : undefined
                        }
                        placeholder="What are we building, what's the rough timeline, and what does success look like?"
                        className={`mt-2 w-full resize-y border-b bg-transparent py-3 text-[17px] leading-relaxed text-[var(--site-ink)] placeholder:text-[var(--site-muted)] focus:outline-none ${
                          errors.message
                            ? 'border-[#9e2a2b]'
                            : 'border-[var(--site-line)] focus:border-[var(--site-ink)]'
                        }`}
                      />
                      {errors.message ? (
                        <p
                          id={`${formId}-message-error`}
                          className="mt-2 text-[13px] text-[#9e2a2b]"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {/* Submit Row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[var(--site-ink)] px-7 text-[14px] font-medium text-[var(--site-fg)] transition-colors duration-200 hover:bg-[var(--site-accent,#33452d)] hover:text-[var(--site-on-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-ink)]"
                      >
                        <span>Prepare note</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>

                      <span className="type-caption text-[var(--site-grey)]">
                        Replies within 24 hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer ref={footerRef} />
    </>
  );
}