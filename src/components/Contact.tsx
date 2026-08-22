"use client";

import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  email: z.string().trim().email("Enter a valid email").max(255).optional().or(z.literal("")),
  machine_type: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

type LeadForm = z.infer<typeof leadSchema>;
type FieldErrors = Partial<Record<keyof LeadForm, string>>;

const EMPTY_FORM: LeadForm = { name: "", company: "", phone: "", email: "", machine_type: "", message: "" };

const inputClasses = "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors";

export function Contact() {
  const [form, setForm] = useState<LeadForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof LeadForm;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    if (!supabase) {
      setErrors({ name: "Could not submit. Please try again." });
      return;
    }

    setErrors({});
    setSubmitting(true);
    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      company: parsed.data.company || null,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      machine_type: parsed.data.machine_type || null,
      message: parsed.data.message || null,
    });
    setSubmitting(false);

    if (error) {
      setErrors({ name: "Could not submit. Please try again." });
      return;
    }
    setSubmitted(true);
    setForm(EMPTY_FORM);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent font-bold">Contact</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              Tell us about your machine.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-md">
              Share a few details and our service team will get back to you within one working day
              with diagnostics and a quote.
            </p>

            <div className="mt-10 space-y-5">
              <a href="tel:+919999502399" className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-ink">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-sm text-muted-foreground">Call us</div>
                  <div className="font-medium">+91 9999502399</div>
                </div>
              </a>
              <a href="https://wa.me/919999502399" target="_blank" rel="noreferrer" className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-ink">
                  <MessageCircle className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-sm text-muted-foreground">WhatsApp</div>
                  <div className="font-medium">Chat with our team</div>
                </div>
              </a>
              <a href="mailto:contact@phdautomations.in" className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-ink">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-medium">contact@phdautomations.in</div>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-ink">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-sm text-muted-foreground">Address</div>
                  <div className="font-medium">PHD Automations, Sector 121, Greater Faridabad, Haryana 121001, India</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-10">
                <CheckCircle2 className="h-10 w-10 text-accent" />
                <p className="mt-4 font-display text-lg font-semibold">Thanks! We&apos;ve got your message.</p>
                <p className="mt-1 text-sm text-muted-foreground">Our team will reach out shortly.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium">Full name *</label>
                    <input id="name" value={form.name} onChange={updateField("name")} className={inputClasses} />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="company" className="text-sm font-medium">Company</label>
                    <input id="company" value={form.company} onChange={updateField("company")} className={inputClasses} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-sm font-medium">Phone *</label>
                    <input id="phone" value={form.phone} onChange={updateField("phone")} className={inputClasses} />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input id="email" type="email" value={form.email} onChange={updateField("email")} className={inputClasses} />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="machine_type" className="text-sm font-medium">Machine type</label>
                    <input id="machine_type" placeholder="e.g. CNC Lathe, VMC, HMC, brand & model" value={form.machine_type} onChange={updateField("machine_type")} className={inputClasses} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="text-sm font-medium">How can we help?</label>
                    <textarea id="message" rows={4} placeholder="Describe the issue or service required" value={form.message} onChange={updateField("message")} className={`${inputClasses} resize-none`} />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 w-full rounded border border-accent text-accent hover:bg-accent hover:text-accent-foreground py-3.5 text-sm font-bold transition-colors disabled:opacity-60 flex items-center justify-center"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send Inquiry"}
                </button>

                <p className="mt-3 text-xs text-muted-foreground text-center">
                  By submitting you agree to be contacted by our team about your inquiry.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
