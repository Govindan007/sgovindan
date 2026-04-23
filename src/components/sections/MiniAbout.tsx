"use client";

import ScrollReveal from "@/components/animations/ScrollReveal";

export default function MiniAbout() {
  return (
    <section id="about" className="py-32 md:py-48 px-6 md:px-12 w-full bg-background flex flex-col items-center justify-center relative z-10">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-12">
        <h2 className="text-lg md:text-xl font-logo uppercase tracking-[0.5em] text-accent">About Me</h2>
        
        <ScrollReveal
          baseOpacity={0.1}
          enableBlur
          baseRotation={3}
          blurStrength={4}
          textClassName="text-3xl md:text-5xl lg:text-5xl xl:text-6xl font-heading font-black uppercase tracking-tight text-foreground leading-[1.2] text-balance"
        >
          I engineer modern web experiences balancing bleeding-edge performance with premium aesthetics. Blending full-stack architecture with data analytics, I build systems that don't just work—they inspire.
        </ScrollReveal>

      </div>
    </section>
  );
}
