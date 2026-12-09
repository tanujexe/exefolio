import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  Check, 
  Copy, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { useSEO } from '../hooks/useSEO';
import { submitContactForm } from '../lib/web3forms';
import { createContactMessage } from '../services/cmsService';

export function ContactPage() {
  useSEO({
    title: 'Contact & Inquiries',
    description: 'Get in touch with Tanuj Agrawal for software engineering internships, full-stack development, and technical collaboration.',
    canonical: 'https://tanujagrawal.dev/contact'
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { copy, copiedText } = useCopyToClipboard();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject:
        formData.subject.trim() || `[Portfolio Inquiry] Message from ${formData.name.trim()}`,
      message: formData.message.trim(),
    };

    if (payload.name.length < 2 || payload.message.length < 5) {
      setError('Please enter your name and a brief message.');
      setLoading(false);
      return;
    }

    try {
      const results = await Promise.allSettled([
        submitContactForm(payload),
        createContactMessage(payload),
      ]);
      const anySuccess = results.some((r) => r.status === 'fulfilled');
      if (!anySuccess) {
        const firstErr = results.find((r) => r.status === 'rejected')?.reason;
        throw new Error(firstErr?.message || 'Something went wrong. Please try again.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-8 space-y-8 w-full font-sans [font-feature-settings:'zero'_0] [font-variant-numeric:normal]">

      {/* Header section with normal Inter typography */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2">
            Get in Touch
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg">
            Have a question, engineering opportunity, or project idea? Send me a direct message below or reach out directly.
          </p>
        </div>

        <a
          href={`tel:${personalInfo.phone}`}
          className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 text-xs font-semibold transition-all shadow-sm active:scale-95 shrink-0 cursor-pointer"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call Directly</span>
        </a>
      </div>

      {/* Main Grid: Form + Quick Contact Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Direct Message Form (col-span-2) */}
        <section className="md:col-span-2 bg-white/80 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
            <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">Send a Direct Message</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Delivered straight to Tanuj&apos;s inbox ({personalInfo.email})
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-white">Message Sent Successfully!</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-sm">
                Thank you for reaching out. I&apos;ll get back to you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Your name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors text-sm font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Email address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors text-sm font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Engineering Opportunity / Project Collaboration"
                  className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors text-sm font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Leave your message, feedback, or opportunity details here..."
                  className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors text-sm font-sans resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-500 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-black font-semibold text-xs shadow-md hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <span>Sending message...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </section>

        {/* Quick Contact & Channels Sidebar */}
        <div className="space-y-4">
          <div className="bg-white/80 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-2">
              Direct Channels
            </h3>

            {/* Email item */}
            <div className="space-y-1">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">Email</span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white truncate transition-colors"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={() => copy(personalInfo.email, { triggerConfetti: true })}
                  className="p-1.5 text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition cursor-pointer"
                  title="Copy email"
                >
                  {copiedText === personalInfo.email ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Phone item with normal number style */}
            <div className="space-y-1">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">Phone</span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white tracking-wide transition-colors"
                >
                  {personalInfo.phone}
                </a>
                <button
                  onClick={() => copy(personalInfo.phone)}
                  className="p-1.5 text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition cursor-pointer"
                  title="Copy phone"
                >
                  {copiedText === personalInfo.phone ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Location item */}
            <div className="space-y-1">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">Location</span>
              <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                Gwalior, MP, India
                <span className="block text-[11px] font-normal text-zinc-500 dark:text-zinc-400 mt-0.5">Open to Bengaluru &amp; Remote</span>
              </p>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="bg-white/80 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-2">
              Online Presence
            </h3>

            <div className="space-y-2 text-xs">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 transition"
              >
                <span className="font-medium">GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 transition"
              >
                <span className="font-medium">LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>

              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 transition"
              >
                <span className="font-medium">Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
