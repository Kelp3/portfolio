import { AlertCircle, Building2, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { NETIUM_BRAND } from '../data/netiumData';
import { submitContactMessage } from '../lib/contactService';
import { CONTACT_LIMITS } from '../types/contact';
import { MagneticButton } from './MagneticButton';

export function ContactSection({
  compact = false,
  initialSubject = '',
}: {
  compact?: boolean;
  initialSubject?: string;
}) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  // Hidden honeypot input for automated spam mitigation
  const [honeypot, setHoneypot] = useState('');
  const mountedAtRef = useRef<number>(Date.now());
  const cooldownUntilRef = useRef<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const validate = (): string | null => {
    if (honeypot.trim().length > 0) {
      return 'Submission could not be verified. Please refresh and try again.';
    }
    if (Date.now() - mountedAtRef.current < 1500) {
      return 'Please take a moment to review your details before submitting.';
    }
    if (Date.now() < cooldownUntilRef.current) {
      return 'Please wait a few seconds before sending another inquiry.';
    }
    if (
      senderName.trim().length < CONTACT_LIMITS.NAME_MIN ||
      senderName.trim().length > CONTACT_LIMITS.NAME_MAX
    ) {
      return `Please enter your full name (${CONTACT_LIMITS.NAME_MIN}–${CONTACT_LIMITS.NAME_MAX} characters).`;
    }
    if (!CONTACT_LIMITS.EMAIL_PATTERN.test(senderEmail.trim())) {
      return 'Please enter a valid email address.';
    }
    if (
      subject.trim().length < CONTACT_LIMITS.SUBJECT_MIN ||
      subject.trim().length > CONTACT_LIMITS.SUBJECT_MAX
    ) {
      return `Please enter a subject (${CONTACT_LIMITS.SUBJECT_MIN}–${CONTACT_LIMITS.SUBJECT_MAX} characters).`;
    }
    if (
      message.trim().length < CONTACT_LIMITS.MESSAGE_MIN ||
      message.trim().length > CONTACT_LIMITS.MESSAGE_MAX
    ) {
      return `Please write a message between ${CONTACT_LIMITS.MESSAGE_MIN} and ${CONTACT_LIMITS.MESSAGE_MAX} characters.`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const validationError = validate();
    if (validationError) {
      setStatusMessage({ type: 'error', text: validationError });
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      cooldownUntilRef.current = Date.now() + 15_000;
      setStatusMessage({
        type: 'success',
        text: 'Your inquiry has been received securely. Our advisory team at Netium Technologies Limited will respond shortly.',
      });
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to send your message right now. You may also reach us directly at info@netiumtechnologies.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-[#050A18] ${
        compact ? 'py-24 sm:py-32 border-t border-white/[0.06]' : 'py-16 sm:py-24'
      }`}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -bottom-32 right-[-8%] w-[580px] h-[580px] rounded-full opacity-20 blur-3xl animate-atmospheric-float"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(59,130,246,0.2) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-12 -left-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(124,58,237,0.32) 0%, rgba(34,211,238,0.12) 50%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        <div className="max-w-4xl space-y-4">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#22D3EE]">
            05 · Contact Us
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.03] text-balance">
            LET&apos;S SECURE YOUR{' '}
            <span className="text-[#22D3EE]">DIGITAL FUTURE.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Company Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Partner with Netium Technologies Limited for cybersecurity strategy, security audits,
              staff awareness training, mobile device management, data encryption, or intelligent
              cloud advisory.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#091124]">
                <Building2 className="w-5 h-5 text-[#22D3EE] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">Company</p>
                  <p className="text-sm font-semibold text-white">
                    {NETIUM_BRAND.contact.company}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${NETIUM_BRAND.contact.email}`}
                className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#091124] hover:border-[#22D3EE]/60 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#22D3EE] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">Email</p>
                  <p className="text-sm font-semibold text-white truncate">
                    {NETIUM_BRAND.contact.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${NETIUM_BRAND.contact.phone}`}
                className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#091124] hover:border-[#3B82F6]/60 transition-colors"
              >
                <Phone className="w-5 h-5 text-[#60A5FA] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">Phone</p>
                  <p className="text-sm font-semibold text-white tabular-nums">
                    {NETIUM_BRAND.contact.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#091124]">
                <MapPin className="w-5 h-5 text-[#A78BFA] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">Location</p>
                  <p className="text-sm font-semibold text-white">
                    {NETIUM_BRAND.contact.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-9 rounded-2xl border border-cyan-500/20 bg-[#091124] space-y-5 shadow-[0_24px_60px_rgba(3,7,18,0.6)]"
            >
              {/* Offscreen Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="company-website">Leave this field empty</label>
                <input
                  id="company-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.NAME_MAX}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-4 rounded-lg border border-white/10 bg-[#030712] text-sm text-white placeholder:text-slate-600 focus:border-[#22D3EE] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={CONTACT_LIMITS.EMAIL_MAX}
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@organisation.com"
                    className="w-full h-11 px-4 rounded-lg border border-white/10 bg-[#030712] text-sm text-white placeholder:text-slate-600 focus:border-[#22D3EE] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={CONTACT_LIMITS.SUBJECT_MAX}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Security assessment, cloud advisory, or awareness training"
                  className="w-full h-11 px-4 rounded-lg border border-white/10 bg-[#030712] text-sm text-white placeholder:text-slate-600 focus:border-[#22D3EE] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  maxLength={CONTACT_LIMITS.MESSAGE_MAX}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your organisation's goals, security priorities, or cloud questions..."
                  className="w-full p-4 rounded-lg border border-white/10 bg-[#030712] text-sm text-white placeholder:text-slate-600 focus:border-[#22D3EE] focus:outline-none transition-colors resize-y"
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
                    statusMessage.type === 'success'
                      ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-cyan-100'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <MagneticButton
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#030712] bg-[#22D3EE] hover:bg-[#38BDF8] disabled:opacity-60 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}</span>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
