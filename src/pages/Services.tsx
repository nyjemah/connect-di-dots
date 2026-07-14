import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { DotsDivider } from "@/components/Logo";

const services = [
  {
    title: "Content Creation",
    dot: "bg-dot-red",
    text: "Cinematic content that makes people stop scrolling — shot, edited and delivered ready to post.",
    items: [
      "Cinematic Reels",
      "TikTok videos",
      "Instagram Reels",
      "Promotional videos",
      "Product videos",
      "Business commercials",
      "Customer testimonials",
      "Drone videos",
      "Professional photography",
    ],
  },
  {
    title: "Social Media Management",
    dot: "bg-dot-amber",
    text: "We run your pages so you can run your business — consistent, on-brand and always engaging.",
    items: [
      "Posting content",
      "Writing captions",
      "Hashtag research",
      "Story management",
      "Community engagement",
      "Scheduling posts",
    ],
  },
  {
    title: "Branding",
    dot: "bg-dot-teal",
    text: "A brand people recognise at a glance — built from the logo up.",
    items: ["Logo design", "Brand colours", "Typography", "Brand identity", "Brand guidelines"],
  },
  {
    title: "Marketing Strategy",
    dot: "bg-dot-purple",
    text: "A clear plan behind every post, backed by research and measured every month.",
    items: [
      "Content planning",
      "Competitor research",
      "Growth strategy",
      "Analytics reports",
      "Campaign planning",
    ],
  },
  {
    title: "Paid Advertising",
    dot: "bg-dot-red",
    text: "Targeted campaigns that put your business in front of the right customers.",
    items: ["Facebook Ads", "Instagram Ads", "Google Ads"],
  },
];

const Services = () => (
  <>
    <section className="container pb-16 pt-36 md:pb-24 md:pt-48">
      <Reveal>
        <SectionHeader
          eyebrow="Services"
          title={
            <>
              Everything your brand needs, <span className="italic">under one roof.</span>
            </>
          }
          description="We combine cinematic content, smart strategy and consistent execution — so every Jamaican business we work with grows."
          level={1}
          dot="red"
        />
      </Reveal>
    </section>

    {services.map((s, i) => (
      <section key={s.title} className="border-t border-border">
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              0{i + 1}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className={`h-3 w-3 rounded-full ${s.dot}`} aria-hidden="true" />
              <h2 className="font-display text-3xl font-medium md:text-4xl">{s.title}</h2>
            </div>
            <p className="mt-5 max-w-md font-light leading-relaxed text-muted-foreground md:text-lg">
              {s.text}
            </p>
          </Reveal>
          <Reveal>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-border pb-3 font-light text-foreground/85"
                >
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    ))}

    <section className="border-t border-border">
      <div className="container py-24 text-center md:py-32">
        <Reveal className="mx-auto max-w-2xl">
          <DotsDivider className="mb-8" />
          <h2 className="font-display text-4xl font-medium md:text-5xl">
            Not sure where to start?
          </h2>
          <p className="mt-6 font-light leading-relaxed text-muted-foreground md:text-lg">
            Our monthly packages bundle the essentials — or tell us your goals and we'll connect
            the dots for you.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/packages"
              className="inline-flex items-center gap-3 border border-foreground/40 px-8 py-3 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-amber hover:text-dot-amber"
            >
              View packages <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 font-sans text-xs font-light uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Talk to us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);

export default Services;
