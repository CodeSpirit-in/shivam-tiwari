import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GraduationCap } from "lucide-react";

export function About() {
  return (
    <Section id="about" accent="#c084fc" eyebrow="Who I am" title="Building things that get used.">
      <div className="grid md:grid-cols-3 gap-6">
        <Reveal from="left" className="md:col-span-2">
          <div className="fx-card h-full glass rounded-[2px] p-8 md:p-10 space-y-5">
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              Software Engineer and product builder behind real, scalable products like{" "}
              <span className="text-foreground font-medium">CodeSpirit</span>,{" "}
              <span className="text-foreground font-medium">AccessWay</span>,{" "}
              <span className="text-foreground font-medium">ExpertKaro</span>, and{" "}
              <span className="text-foreground font-medium">LearnPrep</span> — platforms built for
              meaningful user impact.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              I've built systems end-to-end — from backend architecture to deployment — focused on
              performance, reliability, and real user impact.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              I like building things that don't just exist as ideas, but actually get used, break
              under real load, and still keep running.
            </p>
          </div>
        </Reveal>
        <Reveal from="right" delay={120}>
          <div className="fx-card h-full rounded-[2px] border border-white/10 bg-white/3 p-8 space-y-4 shadow-lg">
            <div className="size-12 rounded-[2px] border border-white/15 bg-white/8 grid place-items-center">
              <GraduationCap className="size-6 text-primary" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Education
              </div>
              <div className="font-semibold mt-1 leading-snug">B.Tech, Information Technology</div>
              <div className="text-sm text-muted-foreground mt-1">
                Maharaja Agrasen Institute of Technology, Delhi
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
