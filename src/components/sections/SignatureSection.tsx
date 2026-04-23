"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function SignatureSection() {
  const containerRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<SVGPathElement>(null);
  const bgText1Ref = useRef<HTMLDivElement>(null);
  const bgText2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // set signature initial dash
      if (signatureRef.current) {
        const pathLength = signatureRef.current.getTotalLength();
        gsap.set(signatureRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        });
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Background Marquee Texts parallax
      gsap.to(bgText1Ref.current, {
        xPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });
      
      gsap.to(bgText2Ref.current, {
        xPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Signature Draw Animation
      if (signatureRef.current) {
        gsap.to(signatureRef.current, {
          strokeDashoffset: 0,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "center center",
            scrub: 1.5,
          }
        });
      }

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[120vh] bg-olive-dark text-background overflow-hidden flex items-center justify-center rounded-t-[3rem] z-20">
      
      {/* Background Scrolling Typography */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center gap-0 lg:-mt-24 opacity-80 font-serif font-black text-accent uppercase leading-none whitespace-nowrap overflow-hidden">
        <div ref={bgText1Ref} className="text-[18vw] leading-[0.8] tracking-widest pl-[10vw]">
          WE DID IT AT THE
        </div>
        <div ref={bgText2Ref} className="text-[18vw] leading-[0.8] tracking-widest -ml-[20vw] text-background/10">
          END I WILL REMEMBER
        </div>
      </div>
      
      {/* Message Label */}
      <div className="absolute top-16 md:top-24 w-full text-center z-10 flex flex-col items-center gap-4">
        <div className="text-accent text-5xl font-logo uppercase">GS</div>
        <p className="text-[10px] md:text-xs tracking-[0.3em] font-bold uppercase text-background/80">Message from Govi</p>
      </div>

      {/* Center Image Placeholder */}
      <div className="relative z-10 w-72 h-[26rem] md:w-96 md:h-[34rem] bg-black/60 overflow-hidden mix-blend-luminosity">
        <Image 
          src="/govi.png" 
          alt="Govindan S Portrait" 
          fill
          className="object-cover object-center grayscale contrast-125 opacity-70"
        />
      </div>

      {/* SVG Signature Layer */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none -mt-12 scale-125 md:scale-150">
        <svg viewBox="0 0 800 400" className="w-[120%] max-w-[1500px] h-auto drop-shadow-2xl">
          {/* A chaotic path mimicking a very large, fast signature */}
          <path
            ref={signatureRef}
            d="M 150 250 C 200 150, 400 -50, 450 150 C 500 250, 600 350, 400 300 C 250 250, 200 350, 250 150 C 300 -50, 500 -100, 400 250 Q 300 450, 600 100"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
