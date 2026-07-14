import { FormEvent, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const CONTACT_EMAIL = "hello@connectdidots.com";

const industries = [
  "Restaurant / Café",
  "Realtor",
  "Hotel / Airbnb",
  "Gym",
  "Barbershop / Salon",
  "Clothing brand",
  "Car dealership",
  "Event promoter",
  "Construction",
  "Other",
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", business: "", industry: "", message: "" });

  const set = (field: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Free Reel enquiry — ${form.business || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nIndustry: ${form.industry}\n\n${form.message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full border-b border-foreground/30 bg-transparent py-2 font-light placeholder:text-muted-foreground/50 focus:border-dot-amber focus:outline-none";
  const labelClass = "mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground";

  return (
    <>
      <section className="container pb-16 pt-36 md:pb-20 md:pt-48">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title={
              <>
                Let's connect <span className="italic">your</span> dots.
              </>
            }
            description="Tell us about your business and we'll create one free Reel — so you can experience the quality of our work before spending a dollar."
            level={1}
            dot="teal"
          />
        </Reveal>
      </section>

      <section className="border-t border-border">
        <div className="container grid gap-16 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <Reveal>
            <form onSubmit={submit} className="space-y-8" aria-label="Contact form">
              <div className="grid gap-8 sm:grid-cols-2">
                <label>
                  <span className={labelClass}>Your name</span>
                  <input required value={form.name} onChange={set("name")} className={inputClass} placeholder="Full name" />
                </label>
                <label>
                  <span className={labelClass}>Business name</span>
                  <input required value={form.business} onChange={set("business")} className={inputClass} placeholder="Your business" />
                </label>
              </div>
              <label className="block">
                <span className={labelClass}>Industry</span>
                <select
                  value={form.industry}
                  onChange={set("industry")}
                  className={`${inputClass} appearance-none bg-background`}
                >
                  <option value="" disabled>
                    Select an industry
                  </option>
                  {industries.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>What are your goals?</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  className={inputClass}
                  placeholder="More customers? A stronger brand? Tell us where you want to grow."
                />
              </label>
              <button
                type="submit"
                className="border border-foreground/40 px-10 py-4 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-teal hover:text-dot-teal"
              >
                Send message
              </button>
              <p className="font-light text-sm text-muted-foreground">
                Submitting opens your email app with everything pre-filled — or write to us
                directly at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-dot-teal underline-offset-4 hover:underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </form>
          </Reveal>

          <Reveal>
            <div className="space-y-10 border-l border-border pl-8 md:pl-12">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  How it starts
                </h2>
                <ol className="mt-4 space-y-4">
                  {[
                    { text: "You reach out — takes two minutes.", dot: "bg-dot-red" },
                    { text: "We shoot one free Reel for your business.", dot: "bg-dot-amber" },
                    { text: "Love it? We build your monthly plan.", dot: "bg-dot-teal" },
                    { text: "Your brand grows, month after month.", dot: "bg-dot-purple" },
                  ].map((s, i) => (
                    <li key={i} className="flex items-start gap-3 font-light text-foreground/85">
                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
                      {s.text}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Find us
                </h2>
                <p className="mt-4 font-light text-foreground/85">Kingston, Jamaica</p>
                <p className="font-light text-muted-foreground">Serving businesses island-wide.</p>
              </div>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Follow along
                </h2>
                <p className="mt-4 font-light text-foreground/85">
                  Instagram · TikTok · Facebook · YouTube
                </p>
                <p className="font-light text-muted-foreground">@connectdidots</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Contact;
