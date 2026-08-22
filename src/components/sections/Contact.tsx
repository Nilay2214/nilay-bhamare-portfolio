import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { personalInfo } from '../../data/portfolioData';
import { validateContactForm, ContactFormData, ValidationErrors, sanitizeString } from '../../utils/validation';
import { Mail, Send, Copy, Check, AlertCircle, Loader2, MessageSquare } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { useSound } from '../../context/SoundContext';

interface ContactProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const Contact: React.FC<ContactProps> = ({ onShowToast }) => {
  const { playClick, playHover, playSuccess } = useSound();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // anti-spam hidden field
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCopyEmail = () => {
    playClick();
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

    // Check anti-spam honeypot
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
        // Send via configured service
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
          onShowToast('Thank you! Your message has been sent successfully.', 'success');
          setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
          setErrors({});
        } else {
          throw new Error('Service responded with an error');
        }
      } else {
        // Safe mailto fallback when no backend is configured yet
        const subject = encodeURIComponent(`[Portfolio Contact] ${sanitizeString(formData.subject)}`);
        const body = encodeURIComponent(
          `Sender: ${sanitizeString(formData.name)} (${sanitizeString(formData.email)})\n\nMessage:\n${sanitizeString(formData.message)}`
        );
        const cleanEmail = personalInfo.email.replace(/\[.*?\]/g, '').trim();
        window.location.href = `mailto:${cleanEmail}?subject=${subject}&body=${body}`;

        playSuccess();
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
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        badge="Get In Touch"
        title="Contact & Opportunities"
        subtitle="Open to software engineering roles, full-stack opportunities, technical discussions, and collaborative projects."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info & Quick Copy (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-primary-400 font-mono text-xs uppercase tracking-wider mb-2">
                <MessageSquare className="w-4 h-4" />
                <span>Direct Inquiries</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Let's Build Reliable Software
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you have an open position, an internship requirement, or a technical inquiry, feel free to reach out directly.
              </p>
            </div>

            {/* Email Copy Card */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Email Address</span>
                  <span className="text-xs sm:text-sm font-mono text-slate-200 truncate block">
                    {personalInfo.email}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                onMouseEnter={playHover}
                aria-label="Copy email address"
                title="Copy Email"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Professional Profiles */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                Connect on Professional Platforms:
              </span>
              <div className="flex flex-col gap-2">
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-primary-400" />
                    LinkedIn &bull; Nilay Bhamare
                  </span>
                  <span className="text-slate-500">&rarr;</span>
                </a>

                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-primary-400" />
                    GitHub &bull; @NilayBhamare
                  </span>
                  <span className="text-slate-500">&rarr;</span>
                </a>

                <a
                  href={personalInfo.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Leetcode className="w-4 h-4 text-amber-400" />
                    LeetCode Profile
                  </span>
                  <span className="text-slate-500">&rarr;</span>
                </a>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Functional Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <GlassCard className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-6">
              Send Direct Message
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Anti-Spam Honeypot Field (Hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="form-honeypot">Leave blank</label>
                <input
                  type="text"
                  id="form-honeypot"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Jane Doe"
                    disabled={isSubmitting}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                      errors.name ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-primary-500'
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
                  <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. jane@company.com"
                    disabled={isSubmitting}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                      errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-primary-500'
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
                <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineering Opportunity / Discussion"
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                    errors.subject ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-primary-500'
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
                <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Provide context on your role, team, or inquiry..."
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-primary-500'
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
              <button
                type="submit"
                disabled={isSubmitting}
                onMouseEnter={playHover}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 disabled:opacity-60 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-primary-500/20 active:scale-98 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Submission...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Verified Message</span>
                  </>
                )}
              </button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
