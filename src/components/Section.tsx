import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  accent,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  /** Colour the page background and section details shift to while this section is on screen. */
  accent: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = document.documentElement;
    // Fires as the section crosses the middle of the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.style.setProperty("--ambient", accent);
        else if (root.style.getPropertyValue("--ambient") === accent) {
          root.style.removeProperty("--ambient");
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--ambient");
    };
  }, [accent]);

  return (
    <section
      ref={ref}
      id={id}
      data-ghost={id.split("-")[0]}
      style={{ "--accent-color": accent } as CSSProperties}
      className="section-stage py-24 px-4 scroll-mt-24"
    >
      <div className="section-beam" aria-hidden="true" />
      <div className="section-body mx-auto max-w-6xl">
        <Reveal from="wipe" className="mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--accent-color)] mb-3">
            {eyebrow}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
          <div className="heading-line" aria-hidden="true" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}
