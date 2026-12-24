"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

const emailAddress = "rmesociety2015@gmail.com";
const fieldClass =
  "w-full rounded-xl border border-[#dfe5e2] bg-white px-4 py-3 text-sm text-[#122f2a] outline-none transition focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20";

export function ContactEnquiryForm() {
  const [form, setForm] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
  });

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`${form.topic} - ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`,
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-[12px] font-bold text-[#42584f]">
        Your name
        <input
          name="name"
          autoComplete="name"
          required
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Full name"
          className={fieldClass}
        />
      </label>
      <label className="grid gap-2 text-[12px] font-bold text-[#42584f]">
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="you@example.com"
          className={fieldClass}
        />
      </label>
      <label className="grid gap-2 text-[12px] font-bold text-[#42584f]">
        Mobile number
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="+91"
          className={fieldClass}
        />
      </label>
      <label className="grid gap-2 text-[12px] font-bold text-[#42584f]">
        Topic
        <select
          name="topic"
          required
          value={form.topic}
          onChange={(event) => updateField("topic", event.target.value)}
          className={fieldClass}
        >
          <option value="">Choose a topic</option>
          <option>Work with us</option>
          <option>Volunteering</option>
          <option>Donation</option>
          <option>Education support</option>
          <option>General enquiry</option>
        </select>
      </label>
      <label className="grid gap-2 text-[12px] font-bold text-[#42584f] sm:col-span-2">
        Your message
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="How can we help?"
          className={`${fieldClass} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
        <p className="mb-0 max-w-[330px] text-[11px] leading-5 text-[#77837d]">
          This opens your email app with the message details filled in.
        </p>
        <button type="submit" className="button button-green">
          Send enquiry <Send size={15} />
        </button>
      </div>
    </form>
  );
}
