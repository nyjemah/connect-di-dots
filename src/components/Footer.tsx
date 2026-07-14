import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { DotsMark } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("You're on the list.", {
      description: "We'll keep you posted on our latest work and offers.",
    });
    setEmail("");
  };

  return (
    <footer className="border-t border-border">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-medium md:text-4xl">Stay connected</h2>
            <p className="mt-3 max-w-md font-light text-muted-foreground">
              Marketing tips, behind-the-scenes and our latest work — straight to your inbox.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex items-end gap-3 md:justify-end">
            <label className="flex-1 md:max-w-sm">
              <span className="mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Email address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@business.com"
                className="w-full border-b border-foreground/30 bg-transparent py-2 font-light placeholder:text-muted-foreground/50 focus:border-dot-amber focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="border border-foreground/30 px-6 py-2 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-amber hover:text-dot-amber"
            >
              Sign up
            </button>
          </form>
        </div>

        <div className="mt-16 grid gap-10 border-t border-border pt-12 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <DotsMark className="h-10 w-10" />
              <span className="font-sans text-sm font-light uppercase tracking-[0.35em]">
                Connect Di Dots
              </span>
            </Link>
            <p className="mt-4 max-w-xs font-light leading-relaxed text-muted-foreground">
              A creative marketing agency helping Jamaican businesses grow through content,
              branding and strategy.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              {nav.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-light text-foreground/80 transition-colors hover:text-dot-amber"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 font-light text-foreground/80">
              <li>
                <a href="mailto:hello@connectdidots.com" className="transition-colors hover:text-dot-amber">
                  hello@connectdidots.com
                </a>
              </li>
              <li>Kingston, Jamaica</li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans text-xs font-light uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-border pt-8 md:flex-row md:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} Connect Di Dots
          </p>
          <p className="font-display text-lg italic text-muted-foreground">
            We don't sell videos. We sell business growth.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
