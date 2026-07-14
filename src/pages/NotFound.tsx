import { Link } from "react-router-dom";
import { DotsDivider } from "@/components/Logo";

const NotFound = () => (
  <section className="container flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
    <DotsDivider className="mb-8" />
    <h1 className="font-display text-6xl font-medium md:text-8xl">404</h1>
    <p className="mt-4 font-light text-muted-foreground md:text-lg">
      This dot isn't connected to anything — the page you're looking for doesn't exist.
    </p>
    <Link
      to="/"
      className="mt-10 border border-foreground/40 px-8 py-3 font-sans text-xs font-light uppercase tracking-[0.3em] transition-colors hover:border-dot-amber hover:text-dot-amber"
    >
      Back home
    </Link>
  </section>
);

export default NotFound;
