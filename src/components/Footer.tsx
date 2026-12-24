import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-4 pt-14 pb-10 text-center">
      <Reveal>
        <p className="text-shimmer font-display text-[clamp(2.25rem,5vw,4rem)] leading-tight tracking-tight">
          <span className="block md:inline">Shivam Tiwari</span>
          <span className="hidden md:inline"> - </span>
          <span className="block md:inline">Software Engineer</span>
        </p>
      </Reveal>
      <p className="mt-6 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Shivam Tiwari. Crafted with care.
      </p>
    </footer>
  );
}
