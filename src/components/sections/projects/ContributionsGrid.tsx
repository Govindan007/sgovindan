"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const contributions = [
  {
    title: "BRAHMA '26",
    role: "National Tech-Cultural Fest",
    items: [
      { subtitle: "Web Infrastructure", text: "Contributed to the development of brahma26.com, the central hub for one of the region's largest national-level festivals." },
      { subtitle: "Architecture", text: "Developed high-performance landing pages and registration modules using Next.js and TypeScript." }
    ]
  },
  {
    title: "IEEE DIGITAL LIBRARY",
    role: "CS Chapter Initiative",
    items: [
      { subtitle: "Impact Scaling", text: "Leading the digital transformation of the IEEE Computer Society chapter’s resource library, drastically improving technical accessibility for 100+ active student members." }
    ]
  },
  {
    title: "ANONYFORUM",
    role: "Open Source Contributor",
    items: [
      { subtitle: "Community Support", text: "Collaborated on a mental-health-focused forum, implementing anonymous communication channels between students and consultants natively utilizing Next.js and Supabase." }
    ]
  },
  {
    title: "NextU EMPOWER",
    role: "Production Optimization Project",
    items: [
      { subtitle: "Performance Engineering", text: "Redesigned core navigation architecture for the startup’s web platform, resulting in a significant, highly-measuable boost in SEO ranking and raw page-load performance metrics." }
    ]
  }
];

export default function ContributionsGrid() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full py-32 bg-background text-olive-dark z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b-2 border-olive-dark/10 pb-8" style={{ containerType: 'inline-size' }}>
          <h2 className="text-[clamp(1.5rem,6.5cqw,4.5rem)] font-heading font-black uppercase tracking-tighter w-full leading-none">
            BATTLEFRONT <span className="text-transparent" style={{ WebkitTextStroke: "2px var(--color-olive-dark)" }}>CONTRIBUTIONS</span>
          </h2>
          <p className="mt-4 md:mt-0 text-accent font-bold uppercase tracking-widest text-sm text-right">
            Open Source & Community Engineering
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12 md:gap-y-16">
          {contributions.map((con, idx) => (
            <div 
              key={idx} 
              ref={(el) => { cardsRef.current[idx] = el; }}
              style={{ containerType: 'inline-size' }}
              className="group flex flex-col border border-olive-dark/10 rounded-xl p-8 hover:bg-olive-dark hover:text-background transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            >
              <h3 className="text-[clamp(1.2rem,8cqw,2.5rem)] font-heading font-black uppercase tracking-tighter leading-none mb-2 group-hover:text-accent transition-colors duration-500 w-full">
                {con.title}
              </h3>
              <h4 className="text-[4.5cqw] sm:text-lg md:text-xl font-serif italic text-olive-mid group-hover:text-background/80 mb-8 border-b border-olive-dark/10 group-hover:border-background/20 pb-6 transition-colors duration-500">
                {con.role}
              </h4>
              
              <div className="flex flex-col gap-6">
                {con.items.map((item, i) => (
                  <div key={i} className="flex flex-col border-l-2 border-accent/50 pl-4">
                    <span className="text-[3.5cqw] sm:text-xs uppercase font-bold tracking-widest text-accent mb-2">
                      /// {item.subtitle}
                    </span>
                    <p className="font-sans text-[4cqw] sm:text-sm md:text-base leading-relaxed opacity-90 group-hover:opacity-100">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
