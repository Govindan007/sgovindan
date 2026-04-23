"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function AchievementsGrid() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 100, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.5)",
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

  const achievements = [
    {
      stat: "301st",
      title: "GLOBAL RANK",
      desc: "IEEEXtreme 18.0: Ranked 301st Globally, 73rd Nationally. IEEEXtreme 17.0: Ranked 408th Globally, 129th Nationally."
    },
    {
      stat: "NOVUS '26",
      title: "SOLE TECH LEAD",
      desc: "Event Coordinator for 5 major events. Architected a custom web-gaming platform handling severe live-traffic for 100+ competitors."
    },
    {
      stat: "20+",
      title: "CLOUD BADGES",
      desc: "Google Cloud Specialist. Focused expertise in Generative AI, Compute, Virtual Machines, and complex AI Integrations."
    },
    {
      stat: "LEAD",
      title: "COMMUNITY ARCHITECT",
      roles: [
        {
          heading: "GDG ON CAMPUS",
          text: "Lead Organizer overseeing 5 teams and driving Google technology adoption across a massive network of 800+ members."
        },
        {
          heading: "IEEE OUTREACH",
          text: "Appointed to spearhead community integration and drive aggressive membership scaling for the Student Branch."
        }
      ]
    }
  ];

  return (
    <section ref={containerRef} className="relative w-full py-32 bg-olive-dark text-background overflow-hidden px-6 md:px-12 z-20 rounded-t-[3rem] -mt-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto flex flex-col pt-12">
        <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tight uppercase mb-16 text-center text-background/80">
          The <span className="text-accent underline decoration-4 underline-offset-8">Impact</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 pb-16">
          {achievements.map((item, idx) => (
            <div 
              key={idx} 
              ref={(el) => { cardsRef.current[idx] = el; }}
              className="group bg-olive-mid/10 border border-background/10 hover:border-accent/50 p-8 md:p-12 rounded-lg flex flex-col justify-between transition-colors duration-500 overflow-hidden relative min-h-[300px]"
            >
              {/* Animated subtle blur sweep on hover */}
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>

              <h3 className="relative z-10 text-[10vw] md:text-[5vw] lg:text-[4vw] font-heading font-black leading-none text-transparent tracking-tighter mb-8 group-hover:scale-105 transition-transform origin-left duration-500 ease-out" style={{ WebkitTextStroke: "2px var(--color-background)" }}>
                {item.stat}
              </h3>
              <div className="relative z-10">
                <h4 className="text-[5vw] sm:text-xl md:text-2xl font-bold uppercase tracking-widest text-accent mb-4">
                  {item.title}
                </h4>
                
                {item.desc && (
                  <p className="text-background/80 font-serif italic text-[4.5vw] sm:text-lg md:text-xl leading-relaxed">
                    {item.desc}
                  </p>
                )}
                
                {item.roles && (
                  <div className="flex flex-col gap-5">
                    {item.roles.map((role, rIdx) => (
                      <div key={rIdx} className="border-l-2 border-accent/30 pl-4">
                        <span className="block font-sans font-bold text-accent/90 text-[3.5vw] sm:text-sm uppercase tracking-widest mb-1">{role.heading}</span>
                        <p className="text-background/80 font-serif italic text-[4vw] sm:text-base md:text-lg leading-relaxed">
                          {role.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
