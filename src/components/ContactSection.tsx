import { ArrowUpRight, Check, Mail, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useClipboardCopy } from '../hooks/useMotionEffects';

export function ContactSection() {
  const { copiedKey, copy } = useClipboardCopy();
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [errorText, setErrorText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormStatus('error');
      setErrorText('Please complete your name, email, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormStatus('error');
      setErrorText('Please enter a valid email address.');
      return;
    }
    setErrorText('');
    setFormStatus('sent');
  };

  const resetForm = () => {
    setSenderName('');
    setSenderEmail('');
    setMessageBody('');
    setFormStatus('idle');
    setErrorText('');
  };

  const emailCopied = copiedKey === 'email';

  const mailtoDraft = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Engineering Inquiry from ${senderName || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `${messageBody}\n\n— ${senderName}${senderEmail ? ` (${senderEmail})` : ''}`
  )}`;

  return (
    <section
      id="contact"
      className="bg-light-inverse-surface text-light-inverse-on-surface py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-light-inverse-primary">
              Let&apos;s Build Together
            </span>
            <h2 className="font-headline text-display-md text-light-inverse-on-surface text-balance">
              Ready to contribute to your engineering team.
            </h2>
            <p className="font-body text-body-lg text-light-inverse-on-surface/85 max-w-prose">
              Seeking entry-level Software Development and Cloud Engineering roles. Based in{' '}
              {PROFILE.location}—open to relocation and remote teams.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-5 sm:p-6 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-5 h-5 text-light-inverse-primary shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-mono-md text-light-inverse-on-surface hover:underline truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copy('email', PROFILE.email)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-primary"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>Copy Email</span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-dark-outline-variant">
                <Phone className="w-5 h-5 text-light-inverse-primary shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="font-mono text-mono-md text-light-inverse-on-surface tabular-nums hover:underline"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-dark-outline-variant">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-dark-surface-container-high text-light-inverse-on-surface font-body text-label-md transition-transform duration-150 hover:-translate-y-0.5 hover:text-light-inverse-primary whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-dark-surface-container-high text-light-inverse-on-surface font-body text-label-md transition-transform duration-150 hover:-translate-y-0.5 hover:text-light-inverse-primary whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-dark-surface-container-high text-light-inverse-on-surface font-body text-label-md transition-transform duration-150 hover:-translate-y-0.5 hover:text-light-inverse-primary whitespace-nowrap"
                >
                  <span>Credly Badges</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    setComposerOpen((prev) => !prev);
                    setFormStatus('idle');
                    setErrorText('');
                  }}
                  aria-expanded={composerOpen}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/15 text-light-inverse-on-surface border border-dark-outline-variant font-body text-label-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-primary"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{composerOpen ? 'Hide Message Form' : 'Write a Message'}</span>
                </button>
              </div>
            </div>

            {composerOpen && (
              <div className="p-5 sm:p-6 rounded-lg bg-dark-surface-container border border-dark-outline-variant">
                {formStatus === 'sent' ? (
                  <div className="flex flex-col gap-3">
                    <p className="font-body text-title-md text-light-inverse-on-surface">
                      Message drafted for Rishank.
                    </p>
                    <p className="font-body text-body-sm text-light-inverse-on-surface/80">
                      Open it in your email client to send directly, or copy the email address above.
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <a
                        href={mailtoDraft}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open Email Draft</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-2 rounded bg-dark-surface-container-high text-light-inverse-on-surface font-body text-label-md hover:text-light-inverse-primary transition-colors"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-[11px] text-light-inverse-on-surface/80"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-light-inverse-on-surface placeholder:text-light-inverse-on-surface/45 font-body text-body-sm focus:outline-none focus:border-light-inverse-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="contact-email"
                        className="font-mono text-[11px] text-light-inverse-on-surface/80"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-light-inverse-on-surface placeholder:text-light-inverse-on-surface/45 font-body text-body-sm focus:outline-none focus:border-light-inverse-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[11px] text-light-inverse-on-surface/80"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={messageBody}
                        onChange={(e) => setMessageBody(e.target.value)}
                        placeholder="Share role details or project context..."
                        className="w-full px-3 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-light-inverse-on-surface placeholder:text-light-inverse-on-surface/45 font-body text-body-sm focus:outline-none focus:border-light-inverse-primary resize-none"
                      />
                    </div>
                    {formStatus === 'error' && (
                      <p className="font-body text-[12px] text-dark-secondary" role="alert">
                        {errorText}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Prepare Email Draft</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
