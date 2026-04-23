"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function GDGSection() {
  const containerRef = useRef<HTMLElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);
  
  // Google Aura Orbs Refs
  const auraBlueRef = useRef<HTMLDivElement>(null);
  const auraRedRef = useRef<HTMLDivElement>(null);
  const auraYellowRef = useRef<HTMLDivElement>(null);
  const auraGreenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Base aura animation executes everywhere
      const animateAura = (ref: React.RefObject<HTMLDivElement | null>, dur: number, xOff: number, yOff: number) => {
        if (!ref.current) return;
        gsap.to(ref.current, {
          x: xOff,
          y: yOff,
          scale: 1.2,
          opacity: 0.15,
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      };
      
      animateAura(auraBlueRef, 5, 100, -50);
      animateAura(auraRedRef, 6, -100, 80);
      animateAura(auraYellowRef, 4, 80, 100);
      animateAura(auraGreenRef, 7, -80, -100);

      // Desktop Only Parallax Mathematics Layer
      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        // Staggered Poster Grid Parallax
        gsap.to(col1Ref.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          }
        });

        gsap.to(col2Ref.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          }
        });

        gsap.to(col3Ref.current, {
          yPercent: -35,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          }
        });
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-olive-dark text-background overflow-hidden py-24 md:py-32 z-10 border-t border-olive-mid/10">
      
      {/* Subtle Google Aura Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 overflow-hidden">
        <div ref={auraBlueRef} className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#4285F4] rounded-full blur-[100px] opacity-0" />
        <div ref={auraRedRef} className="absolute top-1/3 right-1/4 w-[35vw] h-[35vw] bg-[#DB4437] rounded-full blur-[100px] opacity-0" />
        <div ref={auraYellowRef} className="absolute bottom-1/4 left-1/3 w-[45vw] h-[45vw] bg-[#F4B400] rounded-full blur-[100px] opacity-0" />
        <div ref={auraGreenRef} className="absolute bottom-1/3 right-1/3 w-[38vw] h-[38vw] bg-[#0F9D58] rounded-full blur-[100px] opacity-0" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col items-center justify-center text-center space-y-4 mb-20 md:mb-32 pt-16 w-full">
          <h2 className="text-[10vw] sm:text-5xl lg:text-7xl font-heading font-black uppercase tracking-tight leading-[1.1] w-full max-w-4xl text-balance mx-auto pb-2 overflow-hidden">
            <span className="block relative z-10 text-background drop-shadow-2xl mb-2 space-x-2 md:space-x-4">
              <span className="inline-block">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#DB4437]">O</span>
                <span className="text-[#F4B400]">O</span>
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#0F9D58]">L</span>
                <span className="text-[#DB4437]">E</span>
              </span> 
              <span className="inline-block relative">DEVELOPER</span> 
              <span className="inline-block relative">GROUPS</span>
            </span> 
            <span className="text-transparent relative z-0 tracking-widest block mt-4" style={{ WebkitTextStroke: "1.5px var(--color-background)" }}>
              ON CAMPUS
            </span>
          </h2>
          
          <div className="max-w-xl mx-auto pt-6 border-t border-background/20 mt-6">
            <p className="text-accent uppercase font-bold tracking-widest text-xs md:text-sm mb-2">Lead Organizer &bull; 2025 - 2026</p>
            <p className="text-background/80 font-serif italic text-lg md:text-xl text-balance">
              Adi Shankara Institute of Engineering and Technology
            </p>
          </div>
        </div>

        {/* Cinematic Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative pb-32">
          
          {/* Column 1 */}
          <div ref={col1Ref} className="flex flex-col gap-8 md:gap-12 pt-0 md:pt-24 transition-all duration-300">
            {[1, 4].map((num) => (
              <div key={num} className="relative w-full aspect-[3/4] rounded shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
                <Image src={`/gdg/poster-${num}.jpeg`} alt={`GDG Poster ${num}`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-olive-dark/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div ref={col2Ref} className="flex flex-col gap-8 md:gap-12 pt-0 md:-mt-32 transition-all duration-300">
            {[2, 5].map((num) => (
              <div key={num} className="relative w-full aspect-[3/4] rounded shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
                <Image src={`/gdg/poster-${num}.jpeg`} alt={`GDG Poster ${num}`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-olive-dark/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>

          {/* Column 3 */}
          <div ref={col3Ref} className="flex flex-col gap-8 md:gap-12 pt-0 md:pt-48 transition-all duration-300">
            {[3, 6].map((num) => (
              <div key={num} className="relative w-full aspect-[3/4] rounded shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
                <Image src={`/gdg/poster-${num}.jpeg`} alt={`GDG Poster ${num}`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-olive-dark/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
