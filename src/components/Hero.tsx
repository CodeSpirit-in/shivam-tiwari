import shivam from "@/assets/shivam.webp";
import { Reveal } from "./Reveal";
import { Github, Linkedin, Mail, ArrowDown, FileText } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 px-4">
      <div className="mx-auto max-w-6xl grid md:grid-cols-[1fr_auto] gap-12 items-center w-full">
        <Reveal from="left" className="space-y-8">
          <div className="rounded-[2px] border border-white/15 bg-white/8 px-4 py-1.5 inline-flex items-center gap-2 text-xs text-white/85">
            <span className="size-2 rounded-[1px] bg-[#7c3aed] animate-pulse" />
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05]">
            Shivam <span className="text-primary">Tiwari</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Software Engineer building scalable platforms for millions. From OTT micro-drama apps to
            event SaaS architected for 1M+ concurrent users — I ship products end-to-end as an app
            developer, full stack developer, backend developer, AI & LLMS , AI agents and cloud &
            DevOps engineer.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="fx-btn rounded-[2px] border border-white/15 bg-white/8 hover:bg-white/12 px-6 py-3 font-semibold uppercase tracking-[0.2em] text-white/85 transition-colors inline-flex items-center gap-2"
            >
              View Projects <ArrowDown className="size-4" />
            </a>
            <a
              href="/Shivam_Tiwari_AIMl.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-btn rounded-[2px] border border-white/10 bg-white/5 hover:bg-white/8 px-6 py-3 font-semibold uppercase tracking-[0.15em] text-white/80 inline-flex items-center gap-2 transition-colors"
            >
              <FileText className="size-4" /> Download Resume
            </a>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <a
              href="https://github.com/progressmantraclasses"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-btn rounded-[2px] border border-white/10 bg-white/5 hover:bg-white/8 size-11 grid place-items-center transition-colors"
              aria-label="GitHub"
            >
              <Github className="size-5" />
            </a>
            <a
              href="https://linkedin.com/in/shivamtiwari13"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-btn rounded-[2px] border border-white/10 bg-white/5 hover:bg-white/8 size-11 grid place-items-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href="mailto:shivamtiwari28189@gmail.com"
              className="fx-btn rounded-[2px] border border-white/10 bg-white/5 hover:bg-white/8 size-11 grid place-items-center transition-colors"
              aria-label="Email"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </Reveal>

        <Reveal
          from="zoom"
          delay={150}
          className="relative justify-self-center md:justify-self-end"
        >
          <div className="absolute -inset-6 rounded-3xl bg-primary/20 blur-3xl" />
          <div className="fx-card border border-white/10 rounded-[2px] bg-white/3 p-3 shadow-lg">
            <img
              src={shivam}
              alt="Shivam Tiwari, Software Engineer"
              className="size-64 md:size-80 rounded-[2px] object-cover"
              width={640}
              height={640}
              fetchPriority="high"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
