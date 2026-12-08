import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name should be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Enter a valid email address in the format name@example.com.';
      }
      return '';
    case 'subject':
      if (!trimmed) return 'Please enter a subject for your message.';
      if (trimmed.length < 3) return 'Subject should be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please write a short message.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters.';
      return '';
    default:
      return '';
  }
}

export function Contact() {
  const { personal, socials, contactFormEndpoint } = portfolioData;

  const [values, setValues] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submissionState, setSubmissionState] = useState('idle'); // idle | submitting | sent | unconfigured | error
  const [submissionError, setSubmissionError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const emailTimerRef = useRef(null);
  const draftTimerRef = useRef(null);

  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  };

  useEffect(() => {
    return () => {
      if (emailTimerRef.current) window.clearTimeout(emailTimerRef.current);
      if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
    };
  }, []);

  const errors = {
    name: validateField('name', values.name),
    email: validateField('email', values.email),
    subject: validateField('subject', values.subject),
    message: validateField('message', values.message),
  };

  const shouldShowError = (field) => Boolean((touched[field] || submitAttempted) && errors[field]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submissionState !== 'idle') {
      setSubmissionState('idle');
      setSubmissionError('');
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    if (err) {
      setAnnouncement(`${name}: ${err}`);
    }
  };

  const handleCopyEmail = async () => {
    if (socials.email.isPlaceholder) return;
    try {
      await navigator.clipboard.writeText(socials.email.address);
      setCopiedEmail(true);
      if (emailTimerRef.current) window.clearTimeout(emailTimerRef.current);
      emailTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `From: ${values.name.trim()} (${values.email.trim()})\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
      draftTimerRef.current = window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const fieldOrder = ['name', 'email', 'subject', 'message'];
    const firstInvalid = fieldOrder.find((field) => Boolean(errors[field]));

    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      setAnnouncement(`Please fix the form errors. ${errors[firstInvalid]}`);
      return;
    }

    if (!contactFormEndpoint) {
      setSubmissionState('unconfigured');
      setAnnouncement(
        'Your form inputs are valid, but no email delivery service is configured yet.'
      );
      return;
    }

    setSubmissionState('submitting');
    setSubmissionError('');

    try {
      const response = await fetch(contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmissionState('sent');
      setValues(initialForm);
      setTouched({});
      setSubmitAttempted(false);
      setAnnouncement('Your message was sent successfully.');
    } catch (err) {
      setSubmissionState('error');
      setSubmissionError(
        err instanceof Error
          ? err.message
          : 'Unable to send right now. Please try emailing directly.'
      );
      setAnnouncement('Failed to send message. Please try again or email directly.');
    }
  };

  const hasRealEmail = Boolean(socials.email.address && !socials.email.isPlaceholder);
  const hasLinkedIn = Boolean(socials.linkedin.url);

  const mailtoHref = `mailto:${encodeURIComponent(socials.email.address)}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi ${personal.name},\n\n${values.message}\n\nBest regards,\n${values.name} (${values.email})`
  )}`;

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          id="contact-heading"
          eyebrow="06 / Contact"
          title="Let's connect for internships & collaborations."
          subtitle="Interested in software development, AI/ML internship roles, hackathons, or technical collaborations? Reach out directly or use the form below."
        />

        <div className="visually-hidden" aria-live="polite" role="status">
          {announcement}
        </div>

        <div className="contact__grid">
          <motion.div
            className="contact__channels"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="surface-card contact-channel">
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div className="contact-channel__text">
                  <span className="contact-channel__label">Email</span>
                  <p className="contact-channel__value">
                    {hasRealEmail ? socials.email.address : 'Email address placeholder'}
                  </p>
                  {!hasRealEmail && (
                    <span className="contact-channel__sub">
                      Direct email link activates once configured
                    </span>
                  )}
                </div>
              </div>
              {hasRealEmail ? (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              ) : (
                <span className="contact-channel__badge">Pending</span>
              )}
            </div>

            <div className="surface-card contact-channel">
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <Github size={19} aria-hidden="true" />
                </div>
                <div className="contact-channel__text">
                  <span className="contact-channel__label">GitHub</span>
                  <p className="contact-channel__value">{socials.github.handle}</p>
                </div>
              </div>
              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                <span>Open</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="surface-card contact-channel">
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <Linkedin size={19} aria-hidden="true" />
                </div>
                <div className="contact-channel__text">
                  <span className="contact-channel__label">LinkedIn</span>
                  <p className="contact-channel__value">
                    {hasLinkedIn ? socials.linkedin.handle : 'LinkedIn profile placeholder'}
                  </p>
                  {!hasLinkedIn && (
                    <span className="contact-channel__sub">
                      Profile button activates once URL is added
                    </span>
                  )}
                </div>
              </div>
              {hasLinkedIn ? (
                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--sm"
                >
                  <span>Open</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="contact-channel__badge">Pending</span>
              )}
            </div>

            <div className="surface-card contact-channel">
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <MapPin size={19} />
                </div>
                <div className="contact-channel__text">
                  <span className="contact-channel__label">Location</span>
                  <p className="contact-channel__value">{personal.location}</p>
                </div>
              </div>
            </div>

            {!contactFormEndpoint && (
              <details className="contact__setup-details">
                <summary className="contact__setup-summary">
                  <Info size={16} aria-hidden="true" />
                  <span>Email service setup guide (Formspree / Web3Forms)</span>
                </summary>
                <p className="contact__setup-body">
                  No backend is connected yet, so the form validates your fields honestly without
                  faking delivery. To enable live inbox submissions, create a free endpoint on{' '}
                  <strong>Formspree</strong> or <strong>Web3Forms</strong> and paste the URL into{' '}
                  <code>contactFormEndpoint</code> in <code>src/data/portfolioData.js</code>.
                </p>
              </details>
            )}
          </motion.div>

          <motion.form
            className="surface-card contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-field__label">
                  Your Name
                </label>
                <input
                  ref={fieldRefs.name}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  placeholder="Enter your name"
                  className="form-field__control"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={shouldShowError('name') ? 'true' : 'false'}
                  aria-describedby={shouldShowError('name') ? 'contact-name-error' : undefined}
                />
                {shouldShowError('name') && (
                  <span id="contact-name-error" className="form-field__error">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-field__label">
                  Email Address
                </label>
                <input
                  ref={fieldRefs.email}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="form-field__control"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={shouldShowError('email') ? 'true' : 'false'}
                  aria-describedby={shouldShowError('email') ? 'contact-email-error' : undefined}
                />
                {shouldShowError('email') && (
                  <span id="contact-email-error" className="form-field__error">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-field__label">
                Subject
              </label>
              <input
                ref={fieldRefs.subject}
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                placeholder="Internship opportunity / Project collaboration"
                className="form-field__control"
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={shouldShowError('subject') ? 'true' : 'false'}
                aria-describedby={shouldShowError('subject') ? 'contact-subject-error' : undefined}
              />
              {shouldShowError('subject') && (
                <span id="contact-subject-error" className="form-field__error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.subject}</span>
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-field__label">
                Message
              </label>
              <span id="contact-message-hint" className="form-field__hint">
                Minimum 10 characters. Share role details, project context, or questions.
              </span>
              <textarea
                ref={fieldRefs.message}
                id="contact-message"
                name="message"
                required
                minLength={10}
                placeholder="Write your message here..."
                className="form-field__control"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={shouldShowError('message') ? 'true' : 'false'}
                aria-describedby={
                  shouldShowError('message')
                    ? 'contact-message-hint contact-message-error'
                    : 'contact-message-hint'
                }
              />
              {shouldShowError('message') && (
                <span id="contact-message-error" className="form-field__error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.message}</span>
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn--primary"
              disabled={submissionState === 'submitting'}
            >
              <Send size={16} aria-hidden="true" />
              <span>
                {submissionState === 'submitting'
                  ? 'Sending Message...'
                  : contactFormEndpoint
                    ? 'Send Message'
                    : 'Validate & Prepare Message'}
              </span>
            </button>

            {submissionState === 'unconfigured' && (
              <div className="form-status" role="status">
                <div className="form-status__header">
                  <Info size={17} aria-hidden="true" />
                  <span>Validated — Email Service Not Yet Configured</span>
                </div>
                <p className="form-status__body">
                  All fields passed validation, and your message has <strong>not</strong> been sent
                  yet because no email backend is connected. Connect Formspree or Web3Forms via{' '}
                  <code>contactFormEndpoint</code> in <code>src/data/portfolioData.js</code>, or
                  copy your formatted draft below.
                </p>
                <div className="form-status__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={handleCopyDraft}
                  >
                    {copiedDraft ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>{copiedDraft ? 'Message Copied' : 'Copy Draft'}</span>
                  </button>
                  {hasRealEmail && (
                    <a href={mailtoHref} className="btn btn--primary btn--sm">
                      <Mail size={14} aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {submissionState === 'sent' && (
              <div className="form-status form-status--success" role="status">
                <div className="form-status__header">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Message Sent</span>
                </div>
                <p className="form-status__body">
                  Thank you for reaching out. Your message has been delivered via the configured
                  form endpoint.
                </p>
              </div>
            )}

            {submissionState === 'error' && (
              <div className="form-status form-status--error" role="alert">
                <div className="form-status__header">
                  <AlertCircle size={17} aria-hidden="true" />
                  <span>Delivery Error</span>
                </div>
                <p className="form-status__body">{submissionError}</p>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
