import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { DotsDivider } from "@/components/Logo";

const packages = [
  {
    name: "Starter",
    dot: "bg-dot-teal",
    dotText: "text-dot-teal",
    price: "JMD $20,000–$40,000",
    period: "per month",
    blurb: "For businesses ready to show up online with consistent, professional content.",
    features: [
      "4–8 Reels per month",
      "8–15 edited photos",
      "1 content shoot",
      "Caption & hashtag suggestions",
      "All content delivered on time, ready to post",
    ],
  },
  {
    name: "Growth",
    dot: "bg-dot-amber",
    dotText: "text-dot-amber",
    price: "JMD $50,000–$70,000",
    period: "per month",
    featured: true,
    blurb: "For brands that want a team planning, posting and reporting — not just shooting.",
    features: [
      "8–12 Reels per month, plus Stories",
      "15–25 edited photos",
      "2–4 content shoots",
      "Social media posting",
      "Content planning & monthly calendar",
      "Caption & hashtag suggestions",
      "Monthly performance report",
    ],
  },
  {
    name: "Premium",
    dot: "bg-dot-purple",
    dotText: "text-dot-purple",
    price: "JMD $90,000–$250,000+",
    period: "per month",
    blurb: "A full marketing department — content, management, ads and strategy, handled.",
    features: [
      "Weekly content shoots",
      "Unlimited content",
      "Full social media management (IG & FB)",
      "Paid advertising",
      "Strategy meetings",
      "Analytics reporting",
    ],
  },
];

const addons = [
  { service: "Extra Reel", price: "$4,000 – $8,000", dot: "bg-dot-red" },
  { service: "Professional photoshoot", price: "$15,000 – $40,000", dot: "bg-dot-amber" },
  { service: "Drone footage", price: "$10,000 – $25,000", dot: "bg-dot-teal" },
  { service: "Event coverage", price: "$20,000 – $100,000+", dot: "bg-dot-purple" },
  { service: "Logo design", price: "$15,000 – $50,000", dot: "bg-dot-red" },
  { service: "Brand identity package", price: "$50,000 – $150,000", dot: "bg-dot-amber" },
  { service: "Website design", price: "$60,000 – $250,000+", dot: "bg-dot-teal" },
  { service: "Product photography", price: "$10,000 – $50,000", dot: "bg-dot-purple" },
  { service: "Paid ad setup", price: "$15,000 – $40,000 + ad budget", dot: "bg-dot-red" },
];

const Packages = () => (
  <>
    <section className="container pb-16 pt-36 md:pb-24 md:pt-48">
      <Reveal>
        <SectionHeader
          eyebrow="Packages"
          title={
            <>
              One monthly plan. <span className="italic">Zero guesswork.</span>
            </>
          }
          description="Every package is a partnership: professional content on a schedule, and a team focused on growing your business — not just filling your feed."
          align="center"
          level={1}
          dot="teal"
        />
      </Reveal>
    </section>

    <section className="container pb-24 md:pb-32">
      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((p) => (
          <Reveal key={p.name}>
            <div
              className={`flex h-full flex-col border p-8 md:p-10 ${
                p.featured ? "border-dot-amber/60 bg-card" : "border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`h-3 w-3 rounded-full ${p.dot}`} aria-hidden="true" />
                {p.featured && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-dot-amber">
                    Most popular
                  </span>
                )}
              </div>
              <h2 className="mt-6 font-display text-4xl font-medium">{p.name}</h2>
              <p className={`mt-3 font-sans text-sm font-light uppercase tracking-[0.15em] ${p.dotText}`}>
                {p.price}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {p.period}
              </p>
              <p className="mt-5 font-light leading-relaxed text-muted-foreground">{p.blurb}</p>
              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-light text-foreground/85">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${p.dot}`} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-10 inline-flex items-center justify-center gap-3 border border-foreground/40 px-6 py-3 text-center font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-amber hover:text-dot-amber"
              >
                Get started <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center font-light text-muted-foreground">
        Not sure which fits? Start with a <Link to="/contact" className="text-dot-teal underline-offset-4 hover:underline">free Reel</Link> and we'll take it from there.
      </p>
    </section>

    <section className="border-t border-border">
      <div className="container py-24 md:py-32">
        <Reveal>
          <SectionHeader
            eyebrow="Add-ons"
            title="Extras, whenever you need them."
            description="Available alongside any package — priced in JMD."
            dot="purple"
          />
        </Reveal>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <caption className="sr-only">Add-on services and suggested prices in Jamaican dollars</caption>
            <thead>
              <tr className="border-b border-border font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <th scope="col" className="py-4 pr-4 font-medium">Service</th>
                <th scope="col" className="py-4 font-medium">Suggested price (JMD)</th>
              </tr>
            </thead>
            <tbody>
              {addons.map((a) => (
                <tr key={a.service} className="border-b border-border">
                  <td className="py-4 pr-4">
                    <span className="flex items-center gap-3 font-light">
                      <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} aria-hidden="true" />
                      {a.service}
                    </span>
                  </td>
                  <td className="py-4 font-light text-muted-foreground">{a.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="border-t border-border">
      <div className="container py-24 text-center md:py-32">
        <Reveal className="mx-auto max-w-2xl">
          <DotsDivider className="mb-8" />
          <h2 className="font-display text-4xl font-medium md:text-5xl">Ready when you are.</h2>
          <p className="mt-6 font-light leading-relaxed text-muted-foreground md:text-lg">
            Book a discovery meeting and get one free Reel — no strings attached.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 border border-foreground/40 px-10 py-4 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-teal hover:text-dot-teal"
          >
            Contact us <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  </>
);

export default Packages;
