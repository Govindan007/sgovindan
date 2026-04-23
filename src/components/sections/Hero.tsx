"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import LiquidEther from "@/components/backgrounds/LiquidEther";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Entrance animation
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.2
      });

      gsap.from(imageContainerRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.4
      });

      // Simple parallax on scroll
      gsap.to(imageContainerRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
      
      gsap.to(textRef.current, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Mouse Parallax 
      const xToImage = gsap.quickTo(imageRef.current, "x", { duration: 1, ease: "power3.out" });
      const yToImage = gsap.quickTo(imageRef.current, "y", { duration: 1, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        // Move image slightly based on mouse position from center (opposite direction for parallax weight)
        const moveX = (clientX - centerX) * 0.03; 
        const moveY = (clientY - centerY) * 0.03;
        xToImage(-moveX);
        yToImage(-moveY);
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      
      {/* Alive Background - Liquid Ether Simulation */}
      <div className="absolute inset-0 z-0">
        <LiquidEther
          colors={[ '#5227FF', '#FF9FFC', '#B19EEF' ]}
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Massive Background Text */}
      <h1 
        ref={textRef}
        className="absolute text-[22vw] md:text-[25vw] font-hero text-foreground/5 dark:text-foreground/10 whitespace-nowrap tracking-wider uppercase leading-none select-none z-0"
      >
        GOVINDAN
      </h1>

      {/* Central Image Profile */}
      <div 
        ref={imageContainerRef}
        className="relative z-10 w-80 h-[28rem] md:w-[32rem] md:h-[45rem] lg:w-[40rem] lg:h-[50rem] flex flex-col items-center justify-end overflow-visible pointer-events-none"
      >
        {/* Parallax Wrapper */}
        <div ref={imageRef} className="absolute inset-0 w-full h-full drop-shadow-2xl">
          <Image 
            src="/govi.png" 
            alt="Govindan S" 
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>

      {/* Floating Info Boxes */}
      <div className="absolute bottom-12 left-6 md:left-12 max-w-sm z-20 pointer-events-none font-sans">
        <h2 className="text-2xl font-heading font-black tracking-wide uppercase mb-2 text-foreground">Full Stack Developer</h2>
        <p className="text-sm text-foreground/70 text-balance leading-relaxed">
          Currently pursuing Data Analytics, AI/ML, System Architecture, and Workflow Designing.
        </p>
      </div>
      
      <div className="absolute bottom-12 right-6 md:right-12 text-right hidden sm:block z-20 pointer-events-none">
        <p className="text-xs tracking-widest uppercase font-medium text-foreground/50 mb-1">Scroll to explore</p>
        <div className="w-[1px] h-16 bg-foreground/30 mx-auto transform translate-y-2"></div>
      </div>
    </section>
  );
}

