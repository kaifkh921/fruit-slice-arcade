import React, { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Game Feedback');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailTrim = email.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const formatted = [
      `Topic: ${topic}`,
      `From: ${name.trim()} (${email.trim()})`,
      '',
      message.trim(),
    ].join('\n');

    setSubmittedPayload(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Game Feedback');
    setMessage('');
    setErrors({});
    setSubmittedPayload(null);
    setCopied(false);
  };

  return (
    <div className="bg-[#09090f] text-slate-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-xs sm:text-sm font-medium text-amber-300">Contact Us</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Send Feedback or Report a Bug
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          Have a suggestion for Fruit Slice Arcade, a device compatibility note, or a question
          about our privacy terms? Prepare your inquiry below.
        </p>

        {submittedPayload ? (
          <div className="mt-8 rounded-2xl bg-[#12131c] border border-emerald-400/30 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-emerald-300 font-display text-xl font-bold">
              <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Inquiry Prepared</span>
            </div>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Your message passed validation. Because Fruit Slice Arcade runs without external mail
              servers or third-party tracking APIs, no data was transmitted over the network—you can
              copy your formatted message below for your records or send a new inquiry.
            </p>

            <pre className="mt-5 p-4 rounded-xl bg-[#09090f] border border-white/10 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
              {submittedPayload}
            </pre>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#09090f] font-display text-sm font-bold transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1a1c29] hover:bg-[#232638] border border-white/10 text-slate-200 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Write Another Message
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 rounded-2xl bg-[#12131c] border border-white/10 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Enter your name"
                  className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#09090f] border border-white/12 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#09090f] border border-white/12 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-200">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#09090f] border border-white/12 text-slate-100 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              >
                <option value="Game Feedback">Game Feedback</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Device Compatibility">Device Compatibility</option>
                <option value="Privacy or Terms Inquiry">Privacy or Terms Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share your feedback, bug details, or question..."
                className="mt-2 w-full px-3.5 py-2.5 rounded-xl bg-[#09090f] border border-white/12 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Processed locally in your browser—no fake contact details or external tracking.
              </p>

              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#09090f] font-display text-sm sm:text-base font-bold transition-all flex items-center justify-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Prepare Message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
