'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { contactSchema, type ContactFormValues } from '@/lib/schema';
import { budgetOptions, siteConfig } from '@/lib/data';
import { cn } from '@/lib/utils';

<<<<<<< HEAD
function buildWhatsAppLink(data: ContactFormValues) {
  const text = encodeURIComponent(
    `New inquiry from ${data.name || 'website visitor'}\n\nName: ${data.name || ''}\nEmail: ${data.email || ''}\nPhone: ${data.phone || ''}\nCompany: ${data.company || ''}\nBudget: ${data.budget || ''}\n\nMessage:\n${data.message || ''}`
  );
  return `${siteConfig.whatsapp}?text=${text}`;
=======
function buildMailtoLink(data: ContactFormValues) {
  const subject = encodeURIComponent(`New inquiry from ${data.name || 'website visitor'}`);
  const body = encodeURIComponent(
    `Name: ${data.name || ''}\nEmail: ${data.email || ''}\nPhone: ${data.phone || ''}\nCompany: ${data.company || ''}\nBudget: ${data.budget || ''}\n\nMessage:\n${data.message || ''}`
  );
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
>>>>>>> a9e3cbd2987843dbc8445f315c9bb1fff0ba88e9
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormValues) {
<<<<<<< HEAD
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (res.ok && result.success) {
        setSubmitted(true);
        reset();
        return;
      }

      // Email not configured / failed on the server -> fall back to WhatsApp
      window.open(buildWhatsAppLink(data), '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      reset();
    } catch {
      // Network or unexpected error -> fall back to WhatsApp
      window.open(buildWhatsAppLink(data), '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      reset();
    }
=======
    const mailtoLink = buildMailtoLink(data);
    window.location.href = mailtoLink;
    setSubmitted(true);
    reset();
>>>>>>> a9e3cbd2987843dbc8445f315c9bb1fff0ba88e9
  }

  const inputClass =
    'w-full rounded-xl glass px-4 py-3.5 text-base outline-none placeholder:text-white/30 focus:border-accent/60 transition-colors';

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-10 text-center"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-purple shadow-glow">
          <CheckCircle2 size={30} className="text-white" />
        </div>
        <h3 className="text-2xl font-semibold mb-2">Message Sent!</h3>
        <p className="text-base text-white/55 mb-6">
          Thanks for reaching out. Our team will get back to you within 24 hours with your free quotation.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn-outline">
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8 sm:p-10 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-white/60">Name *</label>
          <input {...register('name')} placeholder="Your full name" className={inputClass} />
          {errors.name && <p className="mt-1.5 text-sm text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white/60">Email *</label>
          <input {...register('email')} placeholder="you@company.com" className={inputClass} />
          {errors.email && <p className="mt-1.5 text-sm text-red-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-white/60">Phone *</label>
          <input {...register('phone')} placeholder="+94 7X XXX XXXX" className={inputClass} />
          {errors.phone && <p className="mt-1.5 text-sm text-red-400">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white/60">Company</label>
          <input {...register('company')} placeholder="Your company (optional)" className={inputClass} />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white/60">Budget *</label>
        <select {...register('budget')} className={cn(inputClass, 'appearance-none')} defaultValue="">
          <option value="" disabled className="bg-surface">
            Select a budget range
          </option>
          {budgetOptions.map((b) => (
            <option key={b} value={b} className="bg-surface">
              {b}
            </option>
          ))}
        </select>
        {errors.budget && <p className="mt-1.5 text-sm text-red-400">{errors.budget.message}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white/60">Message *</label>
        <textarea
          {...register('message')}
          rows={5}
          placeholder="Tell us about your project..."
          className={cn(inputClass, 'resize-none')}
        />
        {errors.message && <p className="mt-1.5 text-sm text-red-400">{errors.message.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <button type="submit" disabled={isSubmitting} className="btn-gradient flex-1 disabled:opacity-60">
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending...
            </>
          ) : (
            <>
              Send Message <Send size={16} />
            </>
          )}
        </button>
        <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1">
          WhatsApp Us
        </a>
      </div>
    </form>
  );
}
