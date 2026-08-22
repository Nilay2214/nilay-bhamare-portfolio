import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { personalInfo } from '../../data/portfolioData';
import { validateContactForm, ContactFormData, ValidationErrors, sanitizeString } from '../../utils/validation';
import { Mail, Send, Copy, Check, AlertCircle, Loader2, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { useSound } from '../../context/SoundContext';
import { MagneticButton } from '../common/MagneticButton';
import { trackEvent } from '../../utils/analytics';

interface FinalSceneProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const FinalScene: React.FC<FinalSceneProps> = ({ onShowToast }) => {
  const { playClick, playHover, playSuccess } = useSound();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCopyEmail = () => {
    playClick();
    trackEvent('email_copy', { location: 'contact_section' });
    const cleanEmail = personalInfo.email.replace(/\[.*?\]/g, '').trim();
    navigator.clipboard.writeText(cleanEmail).then(() => {
      setIsCopied(true);
      playSuccess();
      onShowToast('Email address copied to clipboard!', 'success');
      setTimeout(() => setIsCopied(false), 2500);
    }).catch(() => {
      onShowToast('Failed to copy email. Please select and copy manually.', 'error');
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();

    if (formData.honeypot) {
      console.warn('Bot submission prevented via honeypot.');
      return;
    }

    const { isValid, errors: validationErrors } = validateContactForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      onShowToast('Please fix the errors in the form before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    const formEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    try {
      if (accessKey || formEndpoint) {
        const endpoint = formEndpoint || 'https://api.web3forms.com/submit';
        const payload = accessKey ? { ...formData, access_key: accessKey } : formData;

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          playSuccess();
          trackEvent('contact_submit', { location: 'api_form' });
          onShowToast('Thank you! Your message has been sent successfully.', 'success');
          setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
          setErrors({});
        } else {
          throw new Error('Service responded with an error');
        }
      } else {
        const subject = encodeURIComponent(`[Portfolio Contact] ${sanitizeString(formData.subject)}`);
        const body = encodeURIComponent(
          `Sender: ${sanitizeString(formData.name)} (${sanitizeString(formData.email)})\n\nMessage:\n${sanitizeString(formData.message)}`
        );
        const cleanEmail = personalInfo.email.replace(/\[.*?\]/g, '').trim();
        window.location.href = `mailto:${cleanEmail}?subject=${subject}&body=${body}`;

        playSuccess();
        trackEvent('contact_submit', { location: 'mailto_fallback' });
        onShowToast('Opening your default email client with your pre-filled message.', 'info');
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        setErrors({});
      }
    } catch {
      onShowToast('Could not send message automatically. Please email me directly.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="08"
        chapterTitle="FINAL SCENE"
        title="THE STORY ISN'T OVER."
        subtitle="Let's connect for 2027 software engineering roles, technical discussions, or collaboration."
      />

      {/* Cinematic Callout Banner */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono text-accent-blue font-bold tracking-widest uppercase block">
          SOFTWARE DEVELOPER &bull; 2027 PASS-OUT
        </span>
        <h3 className="text-3xl sm:text-5xl font-display font-bold text-warm-white tracking-tight uppercase leading-tight">
          LET'S BUILD SOMETHING WORTH REMEMBERING.
        </h3>
        <p className="text-sm sm:text-base text-warm-stone max-w-xl mx-auto leading-relaxed">
          Open to full-time Software Developer positions, Java &amp; Spring Boot backend roles, and internship opportunities for the 2027 pass-out batch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Info & Social Connections (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="surface-card p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-mono text-warm-muted uppercase tracking-wider block mb-1">
                DIRECT INQUIRY
              </span>
              <h4 className="text-lg font-display font-bold text-warm-white uppercase">
                Get In Touch
              </h4>
            </div>

            {/* Email Copy Card */}
            <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 rounded bg-charcoal text-accent-blue shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[9px] font-mono text-warm-muted uppercase block">EMAIL</span>
                  <span className="text-xs sm:text-sm font-mono text-warm-white truncate block">
                    {personalInfo.email}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                onMouseEnter={playHover}
                aria-label="Copy email address"
                title="Copy Email"
                className="p-2 rounded-lg bg-charcoal hover:bg-charcoal-hover text-warm-stone hover:text-warm-white transition-colors shrink-0 cursor-pointer"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Links List */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-warm-muted uppercase tracking-wider block">
                PROFESSIONAL NETWORKS:
              </span>
              <div className="space-y-2">
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-lg bg-obsidian hover:bg-charcoal border border-charcoal-border text-xs text-warm-stone hover:text-warm-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-accent-blue" />
                    LinkedIn &bull; Nilay Bhamare
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-warm-muted" />
                </a>

                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-lg bg-obsidian hover:bg-charcoal border border-charcoal-border text-xs text-warm-stone hover:text-warm-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-accent-blue" />
                    GitHub &bull; @Nilay2214
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-warm-muted" />
                </a>

                <a
                  href={personalInfo.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-lg bg-obsidian hover:bg-charcoal border border-charcoal-border text-xs text-warm-stone hover:text-warm-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Leetcode className="w-4 h-4 text-accent-amber" />
                    LeetCode Profile
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-warm-muted" />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download={personalInfo.resumeDownloadName}
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-lg bg-obsidian hover:bg-charcoal border border-charcoal-border text-xs text-warm-stone hover:text-warm-white transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-4 h-4 text-accent-blue font-bold text-xs flex items-center justify-center">PDF</span>
                    Resume &bull; 2027 Pass-Out
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-warm-muted" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Functional Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="surface-card p-6 sm:p-8">
            <h4 className="text-base font-display font-bold text-warm-white uppercase mb-6">
              Send Direct Message
            </h4>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Anti-Spam Honeypot Field */}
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

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-warm-stone mb-1.5">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Jane Doe"
                    disabled={isSubmitting}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-obsidian border text-xs sm:text-sm text-warm-white placeholder-warm-muted focus:outline-none transition-colors ${
                      errors.name ? 'border-rose-500' : 'border-charcoal-border focus:border-accent-blue'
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
                  <label htmlFor="contact-email" className="block text-xs font-mono text-warm-stone mb-1.5">
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. jane@company.com"
                    disabled={isSubmitting}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-obsidian border text-xs sm:text-sm text-warm-white placeholder-warm-muted focus:outline-none transition-colors ${
                      errors.email ? 'border-rose-500' : 'border-charcoal-border focus:border-accent-blue'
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

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono text-warm-stone mb-1.5">
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. 2027 Software Engineering Role / Discussion"
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-obsidian border text-xs sm:text-sm text-warm-white placeholder-warm-muted focus:outline-none transition-colors ${
                    errors.subject ? 'border-rose-500' : 'border-charcoal-border focus:border-accent-blue'
                  }`}
                />
                {errors.subject && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-warm-stone mb-1.5">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Provide context regarding your team, role, or inquiry..."
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-obsidian border text-xs sm:text-sm text-warm-white placeholder-warm-muted focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-rose-500' : 'border-charcoal-border focus:border-accent-blue'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                onMouseEnter={playHover}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-warm-white hover:bg-warm-stone disabled:opacity-60 text-obsidian font-mono font-bold text-xs uppercase tracking-wider"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Submission...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>

      {/* Final Cinematic Outro Line */}
      <div className="mt-20 pt-8 border-t border-charcoal-border text-center">
        <p className="text-xs font-mono text-warm-muted tracking-cinematic uppercase">
          THE STORY CONTINUES...
        </p>
      </div>
    </section>
  );
};
