import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import DotsField from "@/components/DotsField";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { DotsDivider, DotsMark } from "@/components/Logo";

const services = [
  {
    title: "Content Creation",
    dot: "bg-dot-red",
    text: "Cinematic Reels, TikToks, promos, product videos, testimonials and drone footage — content built to stop the scroll.",
  },
  {
    title: "Social Media Management",
    dot: "bg-dot-amber",
    text: "Posting, captions, hashtags, stories and community engagement — your pages handled, end to end.",
  },
  {
    title: "Branding",
    dot: "bg-dot-teal",
    text: "Logos, colours, typography and full brand identities that make your business instantly recognisable.",
  },
  {
    title: "Marketing Strategy",
    dot: "bg-dot-purple",
    text: "Content planning, competitor research, growth strategy and analytics that turn attention into sales.",
  },
  {
    title: "Paid Advertising",
    dot: "bg-dot-red",
    text: "Facebook, Instagram and Google ads — targeted campaigns that put your brand in front of buyers.",
  },
  {
    title: "Photography & Video",
    dot: "bg-dot-amber",
    text: "Professional photography and videography, from product shoots to full business commercials.",
  },
];

const steps = [
  { label: "Discover", text: "We meet, learn your business and set goals.", dot: "bg-dot-red" },
  { label: "Plan", text: "A monthly content calendar, built around your brand.", dot: "bg-dot-amber" },
  { label: "Shoot", text: "Cinematic content days at your location.", dot: "bg-dot-teal" },
  { label: "Edit", text: "Scroll-stopping Reels and photos, delivered on time.", dot: "bg-dot-purple" },
  { label: "Post", text: "We publish, caption and engage for you.", dot: "bg-dot-red" },
  { label: "Report", text: "Monthly analytics that show real growth.", dot: "bg-dot-amber" },
];

const packages = [
  {
    name: "Starter",
    price: "JMD $20–40k",
    period: "per month",
    blurb: "4–8 Reels, edited photos and one content shoot — everything you need to show up consistently.",
    dot: "bg-dot-teal",
  },
  {
    name: "Growth",
    price: "JMD $50–70k",
    period: "per month",
    blurb: "More content, more shoots, plus posting, planning and a monthly performance report.",
    dot: "bg-dot-amber",
    featured: true,
  },
  {
    name: "Premium",
    price: "JMD $90k+",
    period: "per month",
    blurb: "Weekly shoots, unlimited content, full social management, paid ads and strategy meetings.",
    dot: "bg-dot-purple",
  },
];

const Home = () => (
  <>
    {/* Hero — full-screen constellation of brand dots */}
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <DotsField className="absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(var(--background) / 0.55) 0%, hsl(var(--background) / 0.85) 75%, hsl(var(--background)) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="fade-slow relative z-10 flex flex-col items-center px-6 text-center">
        <DotsMark className="h-24 w-24 md:h-32 md:w-32" />
        <h1 className="mt-8 font-sans text-3xl font-extralight uppercase tracking-[0.35em] md:text-5xl md:tracking-[0.45em]">
          Connect Di Dots
        </h1>
        <p className="mt-6 max-w-xl font-display text-xl italic text-muted-foreground md:text-2xl">
          Content, branding and marketing that grow Jamaican businesses.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="group flex items-center gap-3 border border-foreground/40 px-8 py-3 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-amber hover:text-dot-amber"
          >
            Get a free Reel
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            to="/packages"
            className="px-8 py-3 font-sans text-xs font-light uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground"
          >
            View packages
          </Link>
        </div>
      </div>
      <a
        href="#intro"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll to content"
      >
        <ChevronDown className="animate-bounce" aria-hidden="true" />
      </a>
    </section>

    {/* Statement */}
    <section id="intro" className="container py-24 md:py-36">
      <Reveal className="mx-auto max-w-4xl text-center">
        <DotsDivider className="mb-10" />
        <p className="font-display text-3xl font-light leading-tight md:text-5xl">
          We don't sell videos. <span className="italic text-dot-amber">We sell business growth.</span>
        </p>
        <p className="mx-auto mt-8 max-w-2xl font-light leading-relaxed text-muted-foreground md:text-lg">
          Connect Di Dots is a creative marketing agency helping Jamaican businesses attract more
          customers, increase sales and build brands people remember — through high-quality
          content, strong identities and strategies that deliver real results.
        </p>
      </Reveal>
    </section>

    {/* Services */}
    <section className="border-t border-border">
      <div className="container py-24 md:py-32">
        <Reveal>
          <SectionHeader
            eyebrow="What we do"
            title="Every dot, connected."
            description="From the first frame to the final report — one team covering everything your brand needs to grow."
            dot="red"
          />
        </Reveal>
        <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group bg-background p-8 transition-colors hover:bg-card md:p-10">
              <span className={`block h-2.5 w-2.5 rounded-full ${s.dot}`} aria-hidden="true" />
              <h3 className="mt-6 font-display text-2xl font-medium">{s.title}</h3>
              <p className="mt-3 font-light leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 font-sans text-xs font-light uppercase tracking-[0.3em] text-dot-teal transition-colors hover:text-foreground"
          >
            Explore all services <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>

    {/* Industries */}
    <section className="py-4">
      <p className="container mb-6 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Who we work with
      </p>
      <Marquee />
    </section>

    {/* Packages teaser */}
    <section className="container py-24 md:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Packages"
          title="Simple monthly plans."
          description="Pick a plan, get consistent professional content — and a partner invested in your growth."
          align="center"
          dot="teal"
        />
      </Reveal>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {packages.map((p) => (
          <Link
            key={p.name}
            to="/packages"
            className={`group border p-8 transition-colors md:p-10 ${
              p.featured ? "border-dot-amber/60 bg-card" : "border-border hover:bg-card"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`h-2.5 w-2.5 rounded-full ${p.dot}`} aria-hidden="true" />
              {p.featured && (
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-dot-amber">
                  Most popular
                </span>
              )}
            </div>
            <h3 className="mt-6 font-display text-3xl font-medium">{p.name}</h3>
            <p className="mt-2 font-sans text-sm font-light uppercase tracking-[0.2em] text-muted-foreground">
              {p.price} <span className="lowercase">{p.period}</span>
            </p>
            <p className="mt-4 font-light leading-relaxed text-muted-foreground">{p.blurb}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-sans text-xs font-light uppercase tracking-[0.3em] text-foreground/70 transition-colors group-hover:text-dot-amber">
              Details <ArrowRight size={13} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>

    {/* Process */}
    <section className="border-t border-border">
      <div className="container py-24 md:py-32">
        <Reveal>
          <SectionHeader
            eyebrow="How it works"
            title="From first meeting to measurable results."
            dot="purple"
          />
        </Reveal>
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <span
            className="absolute left-0 right-0 top-[5px] hidden h-px bg-border lg:block"
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <li key={s.label} className="relative">
              <span className={`relative z-10 block h-3 w-3 rounded-full ${s.dot}`} aria-hidden="true" />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                0{i + 1}
              </p>
              <h3 className="mt-1 font-display text-xl font-medium">{s.label}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Free reel CTA */}
    <section className="border-t border-border">
      <div className="container py-24 text-center md:py-32">
        <Reveal className="mx-auto max-w-2xl">
          <DotsDivider className="mb-8" />
          <h2 className="font-display text-4xl font-medium md:text-5xl">
            Experience our work — <span className="italic text-dot-teal">free</span>.
          </h2>
          <p className="mt-6 font-light leading-relaxed text-muted-foreground md:text-lg">
            We'll create one free Reel for your business so you can see the quality for yourself.
            If you love it, we'll talk about growing your brand consistently.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 border border-foreground/40 px-10 py-4 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-teal hover:text-dot-teal"
          >
            Claim your free Reel <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  </>
);

export default Home;
