"use client";

import { useState } from "react";
import { z } from "zod";
import { ArrowUpRight, MapPin, Phone, Mail, MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(20),
  email: z.string().trim().email("Enter a valid email address.").max(255).optional().or(z.literal("")),
  machine_type: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

type LeadForm = z.infer<typeof leadSchema>;
type FieldErrors = Partial<Record<keyof LeadForm, string>>;
const EMPTY_FORM: LeadForm = { name: "", company: "", phone: "", email: "", machine_type: "", message: "" };
const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your name", maxLength: 100, required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "+91", maxLength: 20, required: true },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", placeholder: "Company name", maxLength: 150, required: false },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com", maxLength: 255, required: false },
  { name: "machine_type", label: "Machine brand & model", type: "text", autoComplete: "off", placeholder: "e.g. CNC lathe, VMC or HMC — brand & model", maxLength: 100, required: false },
] as const;

export function Contact() {
  const [form, setForm] = useState<LeadForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setSubmitError("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError("");
    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof LeadForm;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      const firstField = e.currentTarget.elements.namedItem(parsed.error.issues[0].path[0] as string);
      if (firstField instanceof HTMLElement) firstField.focus();
      return;
    }
    setErrors({});
    if (!supabase) {
      setSubmitError("Enquiry could not be sent. Please call or WhatsApp our team.");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("leads").insert({
        name: parsed.data.name,
        company: parsed.data.company || null,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        machine_type: parsed.data.machine_type || null,
        message: parsed.data.message || null,
      });
      if (error) throw error;
      setSubmitted(true);
      setForm(EMPTY_FORM);
    } catch {
      setSubmitError("Enquiry could not be sent. Your details are still here — try again, or call our team.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div className="contact-details">
          <p className="section-label">Contact</p>
          <h2 id="contact-title">Let’s talk about<br />your machine.</h2>
          <p className="contact-intro">Repairs, maintenance and spare parts across India, including Delhi NCR: Delhi, Noida, Faridabad, Palwal, Gurugram and Manesar.</p>
          <div className="contact-channels">
            <a className="contact-channel" href="tel:+919999502399">
              <span className="contact-channel-icon"><Phone size={19} strokeWidth={1.6} aria-hidden="true" /></span>
              <span><small>Call our team</small><strong>+91 99995 02399</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="contact-channel" href="https://wa.me/919999502399" target="_blank" rel="noreferrer">
              <span className="contact-channel-icon"><MessageCircle size={19} strokeWidth={1.6} aria-hidden="true" /></span>
              <span><small>Prefer WhatsApp?</small><strong>Share a message or part photo</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="contact-channel" href="mailto:contact@phdautomations.in">
              <span className="contact-channel-icon"><Mail size={19} strokeWidth={1.6} aria-hidden="true" /></span>
              <span><small>Email us</small><strong>contact@phdautomations.in</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="contact-location">
            <MapPin size={19} strokeWidth={1.6} aria-hidden="true" />
            <div><strong>Serving Delhi NCR &amp; all of India.</strong><address>PHD Automations, Sector 121, Greater Faridabad,<br />Haryana 121001, India</address></div>
          </div>
        </div>

        <div className="contact-form-panel">
          {submitted ? (
            <div className="contact-success" role="status">
              <CheckCircle2 size={36} strokeWidth={1.5} aria-hidden="true" />
              <h3>Your enquiry is with us.</h3>
              <p>Thanks for sharing the details. Our team will get in touch about your requirement.</p>
              <button type="button" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowUpRight size={16} aria-hidden="true" /></button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-labelledby="enquiry-title" aria-busy={submitting}>
              <div className="contact-form-heading"><h3 id="enquiry-title">Send an enquiry</h3><span>* Required</span></div>
              <div className="contact-fields">
                {fields.map(field => (
                  <div key={field.name} className={field.name === "machine_type" ? "contact-field contact-field-wide" : "contact-field"}>
                    <label htmlFor={`contact-${field.name}`}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>
                    <input id={`contact-${field.name}`} name={field.name} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} maxLength={field.maxLength} required={field.required} value={form[field.name]} onChange={updateField(field.name)} aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined} disabled={submitting} />
                    {errors[field.name] && <p id={`contact-${field.name}-error`} className="contact-field-error">{errors[field.name]}</p>}
                  </div>
                ))}
                <div className="contact-field contact-field-wide">
                  <label htmlFor="contact-message">How can we help?</label>
                  <textarea id="contact-message" name="message" rows={3} placeholder="Describe the fault, service or part you need." maxLength={2000} value={form.message} onChange={updateField("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} disabled={submitting} />
                  {errors.message && <p id="contact-message-error" className="contact-field-error">{errors.message}</p>}
                </div>
              </div>
              {submitError && <p className="contact-submit-error" role="alert">{submitError}</p>}
              <button className="contact-submit" type="submit" disabled={submitting}>
                {submitting ? <><Loader2 size={17} className="contact-spinner" aria-hidden="true" /> Sending enquiry…</> : <>Send enquiry <ArrowUpRight size={17} aria-hidden="true" /></>}
              </button>
              <p className="contact-consent">By sending, you agree to be contacted about this enquiry.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
