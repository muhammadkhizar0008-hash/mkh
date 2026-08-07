import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, Linkedin, FileText, Copy, Check, Send, Sparkles, ExternalLink, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const { personal } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Investment Banking & Networking',
    message: ''
  });

  const handleCopyEmail = (emailStr: string) => {
    navigator.clipboard.writeText(emailStr);
    setCopiedEmail(emailStr);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Create mailto link for direct sending
    const mailtoSubject = encodeURIComponent(`[Website Contact] ${formData.subject} from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`);
    window.open(`mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`);

    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Connect & Collaborate
          </h2>
          <p className="text-xs text-neutral-400 max-w-lg mx-auto mt-2 font-light">
            Open to discussions regarding Queen’s Commerce, Investment Banking recruiting, finance advisory, and VYRONEX business inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Direct Contact Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Primary Personal Email */}
            <div className="p-5 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold">Personal Email</span>
                <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">Active</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a 
                  href={`mailto:${personal.email}`}
                  className="text-xs font-bold text-white hover:text-neutral-300 transition-colors font-mono truncate"
                >
                  {personal.email}
                </a>
                <button
                  onClick={() => handleCopyEmail(personal.email)}
                  className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white shrink-0 transition-colors"
                  title="Copy Personal Email"
                >
                  {copiedEmail === personal.email ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* School Email */}
            <div className="p-5 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold">Queen's University Email</span>
                <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">Smith Commerce</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a 
                  href={`mailto:${personal.schoolEmail}`}
                  className="text-xs font-bold text-white hover:text-neutral-300 transition-colors font-mono truncate"
                >
                  {personal.schoolEmail}
                </a>
                <button
                  onClick={() => handleCopyEmail(personal.schoolEmail)}
                  className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white shrink-0 transition-colors"
                  title="Copy School Email"
                >
                  {copiedEmail === personal.schoolEmail ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Social & Resume Links */}
            <div className="p-5 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 space-y-3">
              <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold block">
                Professional Channels
              </span>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-semibold text-xs flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-neutral-300" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                </a>

                <button
                  onClick={onOpenResume}
                  className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-semibold text-xs flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-neutral-300" />
                    <span>Resume PDF</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                </button>
              </div>

              <a
                href={personal.vyronexUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 font-semibold text-xs flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                  <span>VYRONEX Venture — www.vyronex.co</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 p-6 rounded-2xl bg-neutral-950/60 border border-neutral-800/80"
          >
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Send a Direct Message
            </h3>

            {formSubmitted ? (
              <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-neutral-800 text-white flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white">Opening Email Client...</h4>
                <p className="text-xs text-neutral-400">
                  Thank you for reaching out! Your message draft has been prepared for sending directly to Muhammad.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-neutral-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1 font-medium">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. s.jenkins@firm.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-neutral-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1 font-medium">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-neutral-600 transition-colors"
                  >
                    <option value="Investment Banking & Networking">Investment Banking & Networking</option>
                    <option value="Queen's Commerce Connection">Queen's Commerce Connection</option>
                    <option value="VYRONEX Web Design Inquiry">VYRONEX Web Design Inquiry</option>
                    <option value="Mentorship & Advisory">Mentorship & Advisory</option>
                    <option value="General Connect">General Connect</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1 font-medium">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-neutral-600 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

        {/* Footer */}
        <div className="mt-16 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 font-mono">
          <p>
            Muhammad Khizar © 2026 • Queen’s Commerce ’30
          </p>
          <div className="flex items-center gap-3">
            <span>Smith School of Business</span>
            <span>•</span>
            <span>VYRONEX Founder</span>
          </div>
        </div>

      </div>
    </section>
  );
}
