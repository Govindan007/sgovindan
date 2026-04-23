"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import LiquidEther from "@/components/backgrounds/LiquidEther";
import TextType from "@/components/animations/TextType";

export default function LandingSequence() {
  const masterContainerRef = useRef<HTMLDivElement>(null);
  const imagePinWrapperRef = useRef<HTMLDivElement>(null);
  const imageDisplayRef = useRef<HTMLDivElement>(null);
  const signatureSectionRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);

  // Hero specific
  const heroTextRef = useRef<HTMLHeadingElement>(null);

  // Signature specific
  const signatureTextRef = useRef<HTMLHeadingElement>(null);
  const bgText1Ref = useRef<HTMLDivElement>(null);
  const bgText2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. PIN THE MASTER IMAGE across both sections
      ScrollTrigger.create({
        trigger: masterContainerRef.current,
        pin: imagePinWrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      });

      // 2. TIMELINE FOR IMAGE TRANSFORMATION bridging Hero -> Signature
      const imgTl = gsap.timeline({
        scrollTrigger: {
          trigger: signatureSectionRef.current,
          start: "top bottom", // Starts migrating when signature enters bottom
          end: "top 20%",      // Finishes transition once fully in the signature
          scrub: true,
        }
      });

      imgTl.to(imageDisplayRef.current, {
        filter: "grayscale(1) contrast(1.2) drop-shadow(0 0 0 rgba(0,0,0,0))",
        opacity: 0.5,
        scale: 0.85,
        ease: "power2.inOut",
      });

      // 3. HERO SPECIFIC ANIMATIONS
      gsap.from(heroTextRef.current, { y: 100, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.2 });

      // Parallax for the giant background text
      gsap.to(heroTextRef.current, {
        yPercent: -40, // moves completely up during scroll
        ease: "none",
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      const xToImage = gsap.quickTo(imageDisplayRef.current, "x", { duration: 1, ease: "power3.out" });
      const yToImage = gsap.quickTo(imageDisplayRef.current, "y", { duration: 1, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        // Only run mouse parallax if in the top half of viewport approx
        if (window.scrollY > window.innerHeight) return;

        const { clientX, clientY } = e;
        const moveX = (clientX - window.innerWidth / 2) * 0.03;
        const moveY = (clientY - window.innerHeight / 2) * 0.03;
        xToImage(-moveX);
        yToImage(-moveY);
      };
      window.addEventListener("mousemove", handleMouseMove);

      // 4. SIGNATURE LOCAL ANIMATIONS
      // Handwriting Reveal Animation
      if (signatureTextRef.current) {
        gsap.to(signatureTextRef.current, {
          clipPath: "inset(-50% -50% -50% -50%)",
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: signatureSectionRef.current,
            start: "top 60%",
            end: "center center",
            scrub: 1.5,
          }
        });
      }

      gsap.to(bgText1Ref.current, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: { trigger: signatureSectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 }
      });
      gsap.to(bgText2Ref.current, {
        xPercent: 15, // Starts slightly negative via CSS and moves positive
        ease: "none",
        scrollTrigger: { trigger: signatureSectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 }
      });

      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, masterContainerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={masterContainerRef} className="relative w-full z-10 landing-master">
      <style>{`
        .landing-master .pin-spacer {
          pointer-events: none !important;
        }
      `}</style>

      {/* ==================================================== */}
      {/* THE MASTER PINNED IMAGE LAYER                        */}
      {/* ==================================================== */}
      <div
        ref={imagePinWrapperRef}
        className="absolute top-0 left-0 w-full h-screen z-20 flex items-center justify-center pointer-events-none"
      >
        <div
          ref={imageDisplayRef}
          className="relative w-[100vw] h-[75vh] md:w-[32rem] md:h-[45rem] lg:w-[40rem] lg:h-[50rem] flex flex-col items-center justify-end overflow-visible pointer-events-none transition-colors duration-100 mt-[25vh] md:mt-24 top-0"
          style={{ willChange: "filter, transform, opacity" }}
        >
          <Image
            src="/govi.png"
            alt="Govindan S"
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>

      {/* ==================================================== */}
      {/* HERO SECTION BACKGROUND                              */}
      {/* ==================================================== */}
      <section ref={heroSectionRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background border-b rounded-b-[3rem] pb-8 shadow-2xl z-10">
        <div className="absolute inset-0 z-0 opacity-80 isolate overflow-hidden">
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B19EEF']}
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

        <h1
          ref={heroTextRef}
          className="absolute text-[12.5vw] md:text-[14vw] font-hero text-olive-dark/10 whitespace-nowrap tracking-wider uppercase leading-none select-none z-10 drop-shadow-xl text-center w-full"
        >
          GOVINDAN
        </h1>

        <div className="absolute top-[12vh] md:top-auto md:bottom-12 left-6 md:left-12 max-w-sm z-30 font-sans mix-blend-difference">
          <h2 className="text-2xl font-heading font-black tracking-wide uppercase mb-2 text-background">Full Stack Developer</h2>
          <div className="text-sm text-background/80 text-balance leading-relaxed h-12">
            <TextType
              text={[
                "Currently pursuing Data Analytics",
                "Focusing on AI/ML workflows",
                "Building complex System Architectures",
                "Crafting premium web experiences"
              ]}
              typingSpeed={50}
              deletingSpeed={30}
              pauseDuration={2000}
              showCursor
              cursorCharacter="_"
            />
          </div>
          <a href="/resume/govindan resume s6 final.pdf" target="_blank" rel="noopener noreferrer" className="mt-8 px-8 py-3 border border-background text-background font-bold uppercase tracking-widest text-[3.5vw] sm:text-xs inline-block hover:bg-background hover:text-olive-dark transition-colors duration-300 cursor-pointer relative z-50 pointer-events-auto">
            View Resume
          </a>
        </div>

        <div className="absolute bottom-12 right-6 md:right-12 text-right hidden sm:block z-30 pointer-events-none mix-blend-difference">
          <p className="text-xs tracking-widest uppercase text-background/80 font-bold mb-1">Scroll to explore</p>
          <div className="w-[1px] h-16 bg-background/50 mx-auto transform translate-y-2"></div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* SIGNATURE SECTION BACKGROUND                         */}
      {/* ==================================================== */}
      <section ref={signatureSectionRef} className="relative w-full h-[120vh] bg-olive-dark text-background overflow-hidden flex items-center justify-center pt-0 -mt-24">

        {/* Portfolio F1 Marquee Typography */}
        <div className="absolute bottom-8 lg:bottom-12 z-20 flex flex-col justify-end gap-0 w-full overflow-hidden pointer-events-none uppercase leading-[0.85] whitespace-nowrap mix-blend-difference">
          <div ref={bgText1Ref} className="text-[clamp(2.5rem,6vw,6rem)] font-serif text-accent tracking-tighter w-fit">
            &nbsp;AGGRESSIVE ENGINEERING & BLEEDING-EDGE ANALYTICS &nbsp;&nbsp;&nbsp;&nbsp; AGGRESSIVE ENGINEERING & BLEEDING-EDGE ANALYTICS &nbsp;&nbsp;&nbsp;&nbsp; AGGRESSIVE ENGINEERING & BLEEDING-EDGE ANALYTICS &nbsp;&nbsp;&nbsp;&nbsp;
          </div>
          <div ref={bgText2Ref} className="text-[clamp(2.5rem,6vw,6rem)] font-sans font-black text-background tracking-tighter -ml-[100vw] w-fit">
            &nbsp;TRANSFORMING COMPLEX PROBLEMS INTO DIGITAL REALITY &nbsp;&nbsp;&nbsp;&nbsp; TRANSFORMING COMPLEX PROBLEMS INTO DIGITAL REALITY &nbsp;&nbsp;&nbsp;&nbsp; TRANSFORMING COMPLEX PROBLEMS INTO DIGITAL REALITY &nbsp;&nbsp;&nbsp;&nbsp;
          </div>
        </div>

        {/* Message Label */}
        <div className="absolute top-48 md:top-56 w-full text-center z-30 flex flex-col items-center gap-4">
          <div className="text-accent text-5xl font-logo uppercase">GS</div>
          <p className="text-[10px] md:text-xs tracking-[0.3em] font-bold uppercase text-background/80">Message from Govi</p>
        </div>

        {/* Handwriting Signature Layer */}
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none pt-12">
          <h2
            ref={signatureTextRef}
            className="font-signature text-accent text-[40vw] md:text-[25vw] leading-none transform -rotate-12 drop-shadow-[0_10px_20px_rgba(204,255,0,0.3)]"
            style={{ clipPath: "inset(-50% 100% -50% -50%)" }}
          >
            Govi
          </h2>
        </div>
      </section>

    </div>
  );
}
