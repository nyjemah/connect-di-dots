import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { DotsDivider, LogoTile } from "@/components/Logo";

const team = [
  {
    role: "Creative Director",
    dot: "bg-dot-red",
    text: "The eye behind the lens — photography, videography, editing, lighting and creative direction.",
  },
  {
    role: "Marketing Strategist",
    dot: "bg-dot-teal",
    text: "The plan behind the posts — content calendars, social strategy, scripts, analytics and client communication.",
  },
  {
    role: "Sales & Operations",
    dot: "bg-dot-purple",
    text: "The engine behind the agency — client relationships, contracts, scheduling, invoicing and operations.",
  },
];

const values = [
  { name: "Creativity", dot: "bg-dot-red", text: "Every project should tell a compelling story." },
  { name: "Consistency", dot: "bg-dot-amber", text: "Quality work, on time — every time." },
  { name: "Results", dot: "bg-dot-teal", text: "More awareness, more leads, more sales." },
  { name: "Professionalism", dot: "bg-dot-purple", text: "Clear communication and reliable service." },
  { name: "Innovation", dot: "bg-dot-red", text: "Ahead of trends, always improving." },
  { name: "Relationships", dot: "bg-dot-amber", text: "Long-term partners, not one-time customers." },
];

const About = () => (
  <>
    <section className="container pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <Reveal>
          <SectionHeader
            eyebrow="About us"
            title={
              <>
                The dots between your brand <span className="italic">and your customers.</span>
              </>
            }
            description="Connect Di Dots is a Jamaican creative marketing agency. We exist to help local businesses grow through high-quality content, strong branding and digital marketing that generates real business results."
            level={1}
            dot="amber"
          />
        </Reveal>
        <Reveal className="hidden md:block">
          <LogoTile className="h-44 w-44 lg:h-56 lg:w-56" />
        </Reveal>
      </div>
    </section>

    <section className="border-t border-border">
      <div className="container grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-dot-teal">Vision</p>
          <p className="mt-4 font-display text-2xl font-light leading-snug md:text-3xl">
            To become one of Jamaica's leading creative marketing agencies — recognised for
            high-quality content and measurable business growth.
          </p>
        </Reveal>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-dot-amber">Mission</p>
          <p className="mt-4 font-display text-2xl font-light leading-snug md:text-3xl">
            To help Jamaican businesses grow through professional content, strong brands and
            marketing strategies that deliver real results.
          </p>
        </Reveal>
      </div>
    </section>

    <section className="border-t border-border">
      <div className="container py-20 md:py-28">
        <Reveal>
          <SectionHeader
            eyebrow="The team"
            title="Three roles. One goal."
            description="A founding team built to cover the full journey — from creative vision to strategy to delivery."
            dot="red"
          />
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {team.map((t) => (
            <div key={t.role} className="bg-background p-8 md:p-10">
              <span className={`block h-2.5 w-2.5 rounded-full ${t.dot}`} aria-hidden="true" />
              <h2 className="mt-6 font-display text-2xl font-medium">{t.role}</h2>
              <p className="mt-3 font-light leading-relaxed text-muted-foreground">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border">
      <div className="container py-20 md:py-28">
        <Reveal>
          <SectionHeader eyebrow="What we stand for" title="Our values." dot="purple" />
        </Reveal>
        <dl className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.name} className="border-b border-border pb-6">
              <dt className="flex items-center gap-3 font-display text-xl font-medium">
                <span className={`h-2 w-2 rounded-full ${v.dot}`} aria-hidden="true" />
                {v.name}
              </dt>
              <dd className="mt-2 font-light text-muted-foreground">{v.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="border-t border-border">
      <div className="container py-24 text-center md:py-32">
        <Reveal className="mx-auto max-w-2xl">
          <DotsDivider className="mb-8" />
          <h2 className="font-display text-4xl font-medium md:text-5xl">
            The <span className="italic text-dot-amber">Drake feature</span> of marketing.
          </h2>
          <p className="mt-6 font-light leading-relaxed text-muted-foreground md:text-lg">
            Our goal is simple: to be the first name businesses think of when they need help
            growing their brand — across Jamaica, and eventually the wider Caribbean.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 border border-foreground/40 px-10 py-4 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-amber hover:text-dot-amber"
          >
            Work with us <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  </>
);

export default About;
