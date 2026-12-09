import React, { useState } from 'react';
import { 
  Mail, 
  Copy, 
  Check, 
  Phone, 
  Send, 
  FileText,
  MapPin,
  ArrowUpRight
} from 'lucide-react';
import { GithubBrandIcon, LinkedinBrandIcon } from '../components/ui/Icons';
import { personalInfo } from '../data/personalInfo';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { Link } from 'react-router-dom';
import { SocialHoverCard } from '../components/ui/SocialHoverCard';
import { submitContactForm } from '../lib/web3forms';
import { createContactMessage } from '../services/cmsService';

export function ContactSection({ onOpenResume }) {
  const { copiedText, copy } = useCopyToClipboard();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'SDE Internship / Entry Role',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({ type: '', text: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult({ type: '', text: '' });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: `[Portfolio Inquiry] ${formData.role} - from ${formData.name.trim()}`,
      topic: formData.role,
      message: formData.message.trim(),
    };

    if (payload.name.length < 2 || payload.message.length < 5) {
      setResult({ type: 'error', text: 'Please enter your name and a brief message.' });
      setLoading(false);
      return;
    }

    try {
      const results = await Promise.allSettled([
        submitContactForm(payload),
        createContactMessage({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        }),
      ]);
      const anySuccess = results.some((r) => r.status === 'fulfilled');
      if (!anySuccess) {
        const firstErr = results.find((r) => r.status === 'rejected')?.reason;
        throw new Error(firstErr?.message || 'Failed to send. Please try again.');
      }
      setResult({ type: 'success', text: 'Message sent successfully!' });
      setFormData({
        name: '',
        email: '',
        role: 'SDE Internship / Entry Role',
        message: ''
      });
    } catch (err) {
      setResult({ type: 'error', text: err.message || 'Failed to send. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-8 space-y-4">
      {/* Header with Divider Line like Arman Singh */}
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3 flex-1">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
            Send me a message
          </h2>
          <div className="h-px bg-zinc-800/80 flex-1" />
        </div>
        <Link
          to="/contact"
          className="text-xs font-sans font-medium text-zinc-400 hover:text-white inline-flex items-center gap-1 transition shrink-0"
        >
          <span>Full page</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>

      <p className="text-xs sm:text-sm text-zinc-400 font-sans mb-4">
        Got something to say? Drop a message! I’ll probably respond faster than you expect.
      </p>

      <div className="p-5 sm:p-7 rounded-xl border border-zinc-800/80 bg-zinc-900/30 space-y-6">
        {/* Direct Channels Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
          <div className="p-3 rounded-lg bg-black/60 border border-zinc-800/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <a href={`mailto:${personalInfo.email}`} className="text-zinc-200 hover:text-white truncate">
                {personalInfo.email}
              </a>
            </div>
            <button
              onClick={() => copy(personalInfo.email, { triggerConfetti: true })}
              className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition shrink-0"
              title="Copy email"
            >
              {copiedText === personalInfo.email ? (
                <Check className="w-3.5 h-3.5 text-white" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="p-3 rounded-lg bg-black/60 border border-zinc-800/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <a href={`tel:${personalInfo.phone}`} className="text-zinc-200 hover:text-white">
                {personalInfo.phone}
              </a>
            </div>
            <button
              onClick={() => copy(personalInfo.phone)}
              className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition shrink-0"
              title="Copy phone"
            >
              {copiedText === personalInfo.phone ? (
                <Check className="w-3.5 h-3.5 text-white" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Message Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm font-sans">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-zinc-400 block font-medium">Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Mercer"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-zinc-400 block font-medium">Email</label>
              <input
                type="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-zinc-400 block font-medium">Topic / Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-zinc-800 text-white focus:outline-none focus:border-zinc-500 transition"
            >
              <option value="SDE Internship / Entry Role">SDE Internship / Entry Role</option>
              <option value="Client Project / Web Platform">Client Project / Web Platform</option>
              <option value="Engineering Collaboration">Engineering Collaboration</option>
              <option value="General Conversation">General Conversation</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-zinc-400 block font-medium">Message</label>
            <textarea
              rows="4"
              required
              placeholder="Tell me about what you are building or exploring..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition resize-none"
            />
          </div>

          {result.text && (
            <p
              role="status"
              className={`text-xs font-medium ${
                result.type === 'success' ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {result.text}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-sans font-medium bg-white text-black hover:bg-zinc-200 transition disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? 'Sending...' : 'Send Message'}</span>
            </button>

            <div className="flex items-center gap-2 text-zinc-400">
              <SocialHoverCard
                icon={LinkedinBrandIcon}
                href={personalInfo.linkedin}
                title="LinkedIn Profile"
                name="Tanuj Agrawal"
                role="Engineering @CreatoKite | Full Stack Software Engineer"
                bannerSrc="/math-chalkboard-banner.png"
                avatarSrc="/tanuj-photo.png"
                cardTheme="white"
              />
              <SocialHoverCard
                icon={GithubBrandIcon}
                href={personalInfo.github}
                title="GitHub Profile"
                name="Tanuj Agrawal"
                handle="tanujexe · he/him"
                role="Full-Stack Developer & AI Builder"
                stats="3 followers · 4 following"
                badge="Active Repos"
                bannerType="github-contributions"
                avatarSrc="/tanuj-avatar.png"
              />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
