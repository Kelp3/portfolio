import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MessageSquare, Send } from 'lucide-react';
import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactMessage } from '../lib/portfolioService';
import { FIELD_LIMITS } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';

export function ContactSection({ compact = false }: { compact?: boolean }) {
  const { profile } = usePortfolio();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const validate = (): string | null => {
    if (senderName.trim().length < 2 || senderName.trim().length > FIELD_LIMITS.CONTACT_NAME_MAX) {
      return `Please enter your name (2–${FIELD_LIMITS.CONTACT_NAME_MAX} characters).`;
    }
    if (!FIELD_LIMITS.EMAIL_PATTERN.test(senderEmail.trim())) {
      return 'Please enter a valid email address.';
    }
    if (subject.trim().length < 2 || subject.trim().length > FIELD_LIMITS.CONTACT_SUBJECT_MAX) {
      return `Please enter a subject (2–${FIELD_LIMITS.CONTACT_SUBJECT_MAX} characters).`;
    }
    if (message.trim().length < 10 || message.trim().length > FIELD_LIMITS.CONTACT_MESSAGE_MAX) {
      return `Please write a message between 10 and ${FIELD_LIMITS.CONTACT_MESSAGE_MAX} characters.`;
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
      setStatusMessage({
        type: 'success',
        text: 'Message received securely. Gideon will review your note and get back to you soon.',
      });
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to send your message right now. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const hasDirectChannels =
    Boolean(profile.contactEmail) ||
    Boolean(profile.linkedinUrl) ||
    Boolean(profile.githubUrl) ||
    Boolean(profile.whatsappUrl);

  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-[#06060D] ${
        compact ? 'py-24 sm:py-32 border-t border-white/[0.08]' : 'py-16 sm:py-24'
      }`}
    >
      {/* Animated Organic Gradient Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -bottom-32 right-[-8%] w-[620px] h-[620px] rounded-full opacity-25 blur-3xl animate-organic-drift"
          style={{
            background:
              'radial-gradient(circle, rgba(255,93,34,0.42) 0%, rgba(139,92,246,0.28) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-12 -left-24 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0,229,255,0.32) 0%, rgba(200,255,41,0.12) 50%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-6 space-y-14">
        {/* Oversized Creative Outro Headline */}
        <div className="max-w-5xl space-y-4">
          <p className="font-mono text-xs tracking-wider text-[#C8FF29]">05. Contact</p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-white tracking-tight leading-[0.98] text-balance">
            LET&apos;S BUILD SOMETHING{' '}
            <span className="text-[#FF5D22]">EXTRAORDINARY.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Whether you have a full-stack product in mind, an engineering role to discuss, or a
              technical challenge worth exploring together, send a direct message below.
            </p>

            {hasDirectChannels ? (
              <div className="space-y-3 pt-2">
                {profile.contactEmail && (
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#0C0C18] hover:border-[#FF5D22]/60 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#FF5D22] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-400">Email</p>
                      <p className="text-sm font-medium text-white truncate">
                        {profile.contactEmail}
                      </p>
                    </div>
                  </a>
                )}

                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#0C0C18] hover:border-[#8B5CF6]/60 transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-[#8B5CF6] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-400">LinkedIn</p>
                      <p className="text-sm font-medium text-white truncate">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </a>
                )}

                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#0C0C18] hover:border-[#00E5FF]/60 transition-colors"
                  >
                    <Github className="w-5 h-5 text-[#00E5FF] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-400">GitHub</p>
                      <p className="text-sm font-medium text-white truncate">
                        Explore repositories
                      </p>
                    </div>
                  </a>
                )}

                {profile.whatsappUrl && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-4 rounded-xl border border-white/10 bg-[#0C0C18] hover:border-[#C8FF29]/60 transition-colors"
                  >
                    <MessageSquare className="w-5 h-5 text-[#C8FF29] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-400">WhatsApp</p>
                      <p className="text-sm font-medium text-white truncate">
                        Message on WhatsApp
                      </p>
                    </div>
                  </a>
                )}
              </div>
            ) : (
              <div className="p-5 rounded-xl border border-white/10 bg-[#0C0C18] text-sm text-slate-400 leading-relaxed">
                Submissions are stored securely for Gideon Katwa. Direct email and social links can
                be configured anytime from the Studio Admin.
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-9 rounded-2xl border border-white/15 bg-[#0C0C18] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.CONTACT_NAME_MAX}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full h-11 px-4 rounded-lg border border-white/10 bg-[#06060D] text-sm text-white placeholder:text-slate-600 focus:border-[#C8FF29] focus:outline-none transition-colors"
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
                    maxLength={FIELD_LIMITS.CONTACT_EMAIL_MAX}
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full h-11 px-4 rounded-lg border border-white/10 bg-[#06060D] text-sm text-white placeholder:text-slate-600 focus:border-[#C8FF29] focus:outline-none transition-colors"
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
                  maxLength={FIELD_LIMITS.CONTACT_SUBJECT_MAX}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration or engineering opportunity"
                  className="w-full h-11 px-4 rounded-lg border border-white/10 bg-[#06060D] text-sm text-white placeholder:text-slate-600 focus:border-[#C8FF29] focus:outline-none transition-colors"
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
                  maxLength={FIELD_LIMITS.CONTACT_MESSAGE_MAX}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you are building, timeline, or how we can collaborate..."
                  className="w-full p-4 rounded-lg border border-white/10 bg-[#06060D] text-sm text-white placeholder:text-slate-600 focus:border-[#C8FF29] focus:outline-none transition-colors resize-y"
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
                    statusMessage.type === 'success'
                      ? 'border-[#C8FF29]/40 bg-[#C8FF29]/10 text-[#E9FF99]'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#C8FF29] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <MagneticButton
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#06060D] bg-[#C8FF29] hover:bg-[#D9FF66] disabled:opacity-60 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
