import { ReactNode, useEffect, useRef, useState } from "react";

/** Fades content up when it scrolls into view. Renders visible immediately
    when IntersectionObserver is unavailable (tests, old browsers). */
const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className ?? ""} ${visible ? "reveal-up" : "opacity-0"}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
