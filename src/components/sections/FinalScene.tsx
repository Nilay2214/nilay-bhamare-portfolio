import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { personalInfo } from '../../data/portfolioData';
import { validateContactForm, ContactFormData, ValidationErrors, sanitizeString } from '../../utils/validation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Mail, Send, Copy, Check, AlertCircle, Loader2, ArrowUpRight, FileText } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { trackEvent } from '../../utils/analytics';

interface FinalSceneProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const FinalScene: React.FC<FinalSceneProps> = ({ onShowToast }) => {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);

  const handleCopyEmail = () => {
    trackEvent('email_copy', { location: 'contact_section' });
    const cleanEmail = personalInfo.email.replace(/\[.*?\]/g, '').trim();
    navigator.clipboard
      .writeText(cleanEmail)
      .then(() => {
        setIsCopied(true);
        onShowToast('Email address copied to clipboard.', 'success');
        setTimeout(() => setIsCopied(false), 2500);
      })
      .catch(() => {
        onShowToast('Could not copy email automatically. Please copy it manually.', 'error');
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) return;

    const { isValid, errors: validationErrors } = validateContactForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      setSubmitStatus({ type: 'error', text: 'Please fix the highlighted fields before sending.' });
      onShowToast('Please fix the errors in the form before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    const formEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    try {
      if (accessKey || formEndpoint) {
        const endpoint = formEndpoint || 'https://api.web3forms.com/submit';
        const payload = accessKey
          ? { ...formData, subject: `Portfolio Inquiry from ${formData.name}`, access_key: accessKey }
          : formData;

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          trackEvent('contact_submit', { location: 'api_form' });
          setSubmitStatus({ type: 'success', text: 'Message sent successfully. I will reply soon.' });
          onShowToast('Your message has been sent successfully.', 'success');
          setFormData({ name: '', email: '', message: '', honeypot: '' });
          setErrors({});
        } else {
          throw new Error('Submission failed');
        }
      } else {
        const subject = encodeURIComponent(`[Portfolio Contact] Inquiry from ${sanitizeString(formData.name)}`);
        const body = encodeURIComponent(
          `Sender: ${sanitizeString(formData.name)} (${sanitizeString(formData.email)})\n\nMessage:\n${sanitizeString(formData.message)}`
        );
        const cleanEmail = personalInfo.email.replace(/\[.*?\]/g, '').trim();
        window.location.href = `mailto:${cleanEmail}?subject=${subject}&body=${body}`;

        trackEvent('contact_submit', { location: 'mailto_fallback' });
        setSubmitStatus({
          type: 'info',
          text: `Opening your email client to send to ${cleanEmail}. Your message is preserved above.`,
        });
        onShowToast('Opening your email client with your pre-filled message.', 'info');
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        text: `Automatic delivery failed. Please email ${personalInfo.email} directly — your draft is preserved.`,
      });
      onShowToast('Could not send automatically. Your message has been preserved.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="06"
        chapterTitle="contact"
        title="Get in Touch"
        subtitle="Open to 2027 Software Developer, Java Backend, and Full-Stack Engineering opportunities."
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-5 space-y-6">
          <div className="poster-card p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-mono text-bronze uppercase tracking-wider font-semibold block mb-1">
                Candidate Contact
              </span>
              <h3 className="text-2xl font-display font-bold text-chalk tracking-tight">
                {personalInfo.name}
              </h3>
              <p className="text-xs font-mono text-chalk-ash mt-1">
                Java Backend Developer &middot; {personalInfo.location}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stage border border-hairline flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 rounded-lg bg-charcoal-elevated text-bronze shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono text-chalk-dim uppercase block">Direct Email</span>
                  <a
                    href={personalInfo.social.email}
                    className="text-xs sm:text-sm font-mono text-chalk hover:text-bronze transition-colors truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-charcoal-elevated hover:bg-charcoal-hover text-chalk-ash hover:text-chalk border border-hairline transition-colors shrink-0 cursor-pointer"
              >
                {isCopied ? <Check className="w-4 h-4 text-bronze" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="space-y-2">
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-stage hover:bg-charcoal-elevated border border-hairline text-xs font-mono text-chalk-ash hover:text-chalk transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-bronze" />
                  <span>LinkedIn &bull; nilay-bhamare</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-chalk-dim" />
              </a>

              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-stage hover:bg-charcoal-elevated border border-hairline text-xs font-mono text-chalk-ash hover:text-chalk transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-bronze" />
                  <span>GitHub &bull; @Nilay2214</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-chalk-dim" />
              </a>

              <a
                href={personalInfo.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-stage hover:bg-charcoal-elevated border border-hairline text-xs font-mono text-chalk-ash hover:text-chalk transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Leetcode className="w-4 h-4 text-bronze" />
                  <span>LeetCode &bull; nilaybhamare</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-chalk-dim" />
              </a>

              <a
                href={personalInfo.social.resumeUrl}
                download={personalInfo.resumeDownloadName}
                className="flex items-center justify-between p-3 rounded-xl bg-stage hover:bg-charcoal-elevated border border-hairline text-xs font-mono text-chalk-ash hover:text-chalk transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-bronze" />
                  <span>Download Resume (PDF)</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-chalk-dim" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="poster-card p-6 sm:p-8">
            <h3 className="text-lg font-display font-bold text-chalk mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="final-honeypot">Leave blank</label>
                <input
                  type="text"
                  id="final-honeypot"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-chalk-ash mb-1.5">
                    Your Name <span className="text-bronze">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    disabled={isSubmitting}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-stage border text-sm text-chalk placeholder-chalk-dim focus:outline-none transition-colors ${
                      errors.name ? 'border-rose-500' : 'border-hairline focus:border-bronze'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-chalk-ash mb-1.5">
                    Your Email <span className="text-bronze">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    disabled={isSubmitting}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-stage border text-sm text-chalk placeholder-chalk-dim focus:outline-none transition-colors ${
                      errors.email ? 'border-rose-500' : 'border-hairline focus:border-bronze'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-chalk-ash mb-1.5">
                  Message <span className="text-bronze">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share context about your team, role, or inquiry..."
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-stage border text-sm text-chalk placeholder-chalk-dim focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-rose-500' : 'border-hairline focus:border-bronze'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`p-3.5 rounded-xl border text-xs font-mono ${
                    submitStatus.type === 'success'
                      ? 'border-bronze/50 bg-bronze/10 text-chalk'
                      : submitStatus.type === 'error'
                      ? 'border-rose-500/40 bg-rose-950/60 text-rose-100'
                      : 'border-hairline bg-stage text-chalk-ash'
                  }`}
                >
                  {submitStatus.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-chalk hover:bg-chalk/90 disabled:opacity-60 text-stage font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
