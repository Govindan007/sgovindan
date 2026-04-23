"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import TextType from "@/components/animations/TextType";

export default function MySessions() {
  const containerRef = useRef<HTMLElement>(null);
  const leftStickyRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Sticky Left Column
      // Because we want it sticky while scrolling horizontally across the right container
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: leftStickyRef.current,
        pinSpacing: false, // Let the right side freely scroll
      });

      // 2. Poster Reveal Animations - "Clip Pull & Zoom Out" Mechanism
      imageRefs.current.forEach((el) => {
        if (!el) return;
        
        const img = el.querySelector('img');
        
        // Setup initial blind state
        gsap.set(el, { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" });
        if (img) gsap.set(img, { scale: 1.6 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 85%", // Trigger right before it fully centers
            end: "top 35%",
            scrub: 1.2,
          }
        });

        // Pull the clip mask completely fully
        tl.to(el, { clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)", ease: "power2.inOut" }, 0);
        // Depress the scale constraint perfectly alongside it
        if (img) tl.to(img, { scale: 1, ease: "power2.out" }, 0);
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-background text-foreground overflow-visible border-none z-20 rounded-t-[3rem] pb-32 pt-16 mt-[-3rem]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row relative">
        
        {/* Left Column - STICKY HDR */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen flex flex-col justify-center pointer-events-none relative z-10" ref={leftStickyRef}>
          <div className="flex flex-col gap-4 max-w-lg">
            <h2 className="text-[11vw] sm:text-6xl md:text-7xl lg:text-[8vw] font-heading font-black uppercase tracking-tighter leading-none w-full">
              <span className="text-transparent" style={{ WebkitTextStroke: "2px var(--color-foreground)" }}>MY</span><br/>
              SESSIONS
            </h2>
            <div className="w-16 md:w-24 h-2 bg-accent mt-4 md:mt-8"></div>
            <div className="mt-6 md:mt-12 h-20 max-w-md">
              <TextType 
                as="p"
                className="font-serif italic text-xl md:text-3xl text-foreground/80 leading-relaxed"
                text={[
                  "Leading technical talks.", 
                  "Hosting interactive workshops.", 
                  "Running developer deep-dives."
                ]}
                typingSpeed={60}
                deletingSpeed={40}
                pauseDuration={2500}
                showCursor
                cursorCharacter="|"
                startOnVisible
              />
            </div>
          </div>
        </div>

        {/* Right Column - SCROLLING POSTER RACK */}
        <div className="w-full md:w-1/2 flex flex-col gap-24 md:gap-40 pt-0 md:pt-[20vh] pb-[10vh] relative z-20">
          
          {/* Poster 3 */}
          <div className="flex flex-col gap-6 group cursor-pointer pl-0 md:pl-12">
            <div 
              ref={(el) => { imageRefs.current[0] = el; }} 
              className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-foreground/5 shadow-2xl rounded"
            >
              <Image 
                src="/gdg/poster-3.jpeg" 
                alt="Session Poster 3" 
                fill 
                className="object-cover object-center grayscale contrast-125 opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
              />
            </div>
            <div className="flex justify-between items-end border-b-2 border-foreground/10 pb-4">
              <h3 className="text-2xl md:text-3xl font-heading font-bold uppercase tracking-tight">Main Event Keynote</h3>
              <span className="text-accent text-sm md:text-base font-bold tracking-widest uppercase">01</span>
            </div>
          </div>

          {/* Poster 5 */}
          <div className="flex flex-col gap-6 group cursor-pointer pr-0 md:pr-12">
            <div 
              ref={(el) => { imageRefs.current[1] = el; }} 
              className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-foreground/5 shadow-2xl rounded"
            >
              <Image 
                src="/gdg/poster-5.jpeg" 
                alt="Session Poster 5" 
                fill 
                className="object-cover object-center grayscale contrast-125 opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
              />
            </div>
            <div className="flex justify-between items-end border-b-2 border-foreground/10 pb-4">
              <h3 className="text-2xl md:text-3xl font-heading font-bold uppercase tracking-tight">Technical Workshop</h3>
              <span className="text-accent text-sm md:text-base font-bold tracking-widest uppercase">02</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
