"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, HeartHandshake } from "lucide-react";
import { programs } from "@/content/site-data";

export function DonationForm() {
  const amounts = [500, 1000, 2500, 5000];
  const [amount, setAmount] = useState("1000");
  const [frequency, setFrequency] = useState<"Once" | "Monthly">("Once");
  const [submitted, setSubmitted] = useState(false);
  const formattedAmount = amount ? Number(amount).toLocaleString("en-IN") : "0";

  return (
    <form className="donation-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
      <div className="form-heading">
        <span className="form-icon"><HeartHandshake size={20} /></span>
        <div><h2>Choose your gift</h2><p>Your support helps neighbors thrive.</p></div>
      </div>
      <div className="choice-row" role="group" aria-label="Gift frequency">
        {(["Once", "Monthly"] as const).map((item) => <button key={item} type="button" aria-pressed={frequency === item} className={`choice-pill ${frequency === item ? "selected" : ""}`} onClick={() => setFrequency(item)}>{item}</button>)}
      </div>
      <div className="amount-grid">
        {amounts.map((item) => <button key={item} type="button" aria-pressed={amount === String(item)} className={`amount-choice ${amount === String(item) ? "selected" : ""}`} onClick={() => setAmount(String(item))}>₹{item.toLocaleString("en-IN")}</button>)}
      </div>
      <label className="field-label" htmlFor="custom-amount">Or enter another amount</label>
      <div className="currency-field"><span>₹</span><input id="custom-amount" name="amount" type="number" min="1" value={amount} onChange={(event) => setAmount(event.target.value)} required /></div>
      <label className="field-label" htmlFor="donor-email">Email address</label>
      <input className="text-field" id="donor-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      <button className="button button-green button-full" type="submit">Continue with ₹{formattedAmount} <ArrowRight size={17} /></button>
      <p className="form-note">This demo does not collect payment details or process a donation.</p>
      {submitted && <p className="success-note"><Check size={17} /> Your ₹{formattedAmount} {frequency.toLowerCase()} gift is ready. A secure payment connection would be added here.</p>}
    </form>
  );
}

export function MessageForm({ kind = "contact" }: { kind?: "contact" | "volunteer" }) {
  const [sent, setSent] = useState(false);
  const volunteer = kind === "volunteer";
  return (
    <form className="message-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <div className="form-grid">
        <label className="field-label">Your name<input className="text-field" name="name" autoComplete="name" placeholder="Full name" required /></label>
        <label className="field-label">Email address<input className="text-field" type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
        {volunteer && <label className="field-label">Area of interest<select className="text-field" name="interest" defaultValue="" required><option value="" disabled>Choose an area</option>{programs.map((program) => <option key={program.slug}>{program.title}</option>)}</select></label>}
        <label className={`field-label ${volunteer ? "" : "field-wide"}`}>{volunteer ? "Availability" : "Subject"}<input className="text-field" name="subject" placeholder={volunteer ? "Days or hours that suit you" : "How can we help?"} required /></label>
        <label className="field-label field-wide">{volunteer ? "A little about you" : "Your message"}<textarea className="text-field" name="message" rows={5} placeholder="Write a few lines..." required /></label>
      </div>
      <button className="button button-green" type="submit">{volunteer ? "Send volunteer interest" : "Send message"} <ArrowRight size={17} /></button>
      <p className="form-note">This is a demo form. Nothing is sent to a server.</p>
      {sent && <p className="success-note"><Check size={17} /> Thanks — your {volunteer ? "interest" : "message"} has been noted in this demo.</p>}
    </form>
  );
}

export function FAQList({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <div className={`faq-item ${open === index ? "is-open" : ""}`} key={item.question}>
          <h3><button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>{item.question}<ChevronDown size={18} /></button></h3>
          {open === index && <p>{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}

export function ProgressBar({ raised, goal }: { raised: number; goal: number }) {
  const percent = Math.min(100, Math.round((raised / goal) * 100));
  return <div className="progress-wrap"><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><div className="progress-caption"><span>${raised.toLocaleString()} raised</span><span>{percent}% of ${goal.toLocaleString()}</span></div></div>;
}
