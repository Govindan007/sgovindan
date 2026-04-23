"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

// Enforce layout-effect safety for GSAP DOM readings
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const getScrollAmount = () => {
        if (!scrollWrapperRef.current) return 0;
        // Padding buffer to ensure final image absolutely clears
        return scrollWrapperRef.current.scrollWidth - window.innerWidth + 300;
      };

      // 1. Horizontal Motion
      const tween = gsap.to(scrollWrapperRef.current, {
        x: () => -getScrollAmount(),
        ease: "none",
      });

      // Pin the Section securely
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        pinSpacing: true, // Explicitly enforce document push down
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
      });

      // 2. High-End Lando Norris Color Shift -> transition from Olive Dark to Beige
      gsap.to(sectionRef.current, {
        backgroundColor: "var(--color-background)",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

    }, sectionRef);

    // Force ScrollTrigger to cleanly remeasure bounds after CSS structure finalizes
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 700);

    return () => {
      clearTimeout(timeout);
      ctx.revert();
    };
  }, []);

  const galleryItems = [
    { type: "image", src: "/gallery/Govindan S.jpg", w: "w-[80vw] md:w-[30vw]", h: "h-[50vh]", offset: "-mt-[15vh]" },
    { type: "image", src: "/gallery/pic8.JPG", w: "w-[70vw] md:w-[35vw]", h: "h-[45vh]", offset: "mt-[25vh]" },
    { type: "quote", text: `"It doesn't matter where you start, it's how you progress from there."`, w: "w-[90vw] md:w-[45vw]" },
    { type: "image", src: "/gallery/pic13.jpeg", w: "w-[50vw] md:w-[20vw]", h: "h-[35vh]", offset: "-mt-[20vh]" },
    { type: "image", src: "/gallery/pic10.jpeg", w: "w-[65vw] md:w-[28vw]", h: "h-[60vh]", offset: "mt-[10vh]" },
    { type: "image", src: "/gallery/pic4.jpeg", w: "w-[80vw] md:w-[35vw]", h: "h-[40vh]", offset: "-mt-[30vh]" },
    { type: "image", src: "/gdg/poster-5.jpeg", w: "w-[55vw] md:w-[22vw]", h: "h-[45vh]", offset: "mt-[15vh]" },
    { type: "quote", text: `"Engineering isn't just code; it's the geometry of problem-solving."`, w: "w-[90vw] md:w-[45vw]" },
    { type: "image", src: "/gallery/pic5.jpg", w: "w-[75vw] md:w-[30vw]", h: "h-[55vh]", offset: "-mt-[10vh]" },
    { type: "image", src: "/gallery/pic6.jpg", w: "w-[60vw] md:w-[25vw]", h: "h-[30vh]", offset: "mt-[35vh]" },
    { type: "image", src: "/gallery/pic7.JPG", w: "w-[90vw] md:w-[40vw]", h: "h-[50vh]", offset: "-mt-[25vh]" },
    { type: "image", src: "/gallery/pic14.JPG", w: "w-[50vw] md:w-[20vw]", h: "h-[35vh]", offset: "mt-[5vh]" },
    { type: "image", src: "/gallery/pic9.JPG", w: "w-[70vw] md:w-[28vw]", h: "h-[45vh]", offset: "-mt-[15vh]" },
    { type: "image", src: "/gallery/pic11.jpeg", w: "w-[65vw] md:w-[26vw]", h: "h-[60vh]", offset: "mt-[20vh]" },
    { type: "image", src: "/gallery/pic3.jpeg", w: "w-[80vw] md:w-[35vw]", h: "h-[40vh]", offset: "-mt-[10vh]" },
  ];

  return (
    <section ref={sectionRef} className="h-screen w-full bg-olive-mid text-background overflow-hidden border-t-[1px] border-olive-dark/10">

      {/* Background Topo Lines (Pure CSS overlay) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(20,20,20,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,20,20,0.05)_1px,transparent_1px)] bg-[size:10rem_10rem]" />

      <div
        ref={scrollWrapperRef}
        className="h-full flex items-center w-max gap-16 md:gap-32 px-6 md:px-32 relative z-10"
      >

        {/* Intro Pillar */}
        <div className="flex flex-col gap-4 w-[85vw] md:w-[45vw] shrink-0 mb-32">
          <h2 className="text-5xl md:text-8xl font-heading font-black uppercase text-olive-dark leading-none">
            Gallery &<br /> <span className="text-accent underline decoration-8 underline-offset-8 decoration-olive-dark">Impact</span>
          </h2>
          <p className="mt-6 text-olive-dark/70 uppercase tracking-widest font-bold text-sm">Scroll horizontally to explore</p>
        </div>

        {/* Scattered Dynamic Items */}
        <div className="relative h-full flex items-center justify-between gap-12 md:gap-24 pb-16">
          {galleryItems.map((item, idx) => {
            if (item.type === "quote") {
              return (
                <div key={idx} className={`${item.w} shrink-0 flex flex-col justify-center gap-6 px-4`}>
                  <h3 className="font-serif text-4xl md:text-6xl text-olive-dark italic leading-tight text-balance">
                    {item.text}
                  </h3>
                  <div className="w-24 mt-4 text-accent text-5xl font-logo transform -rotate-6">GS</div>
                </div>
              );
            }

            return (
              <div
                key={idx}
                className={`${item.w} ${item.h} ${item.offset} shrink-0 relative group overflow-hidden bg-olive-dark/20 rounded shadow-[0_20px_50px_rgba(0,0,0,0.3)]`}
              >
                <Image
                  src={item.src!}
                  alt={`Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover object-center grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 text-xs font-bold font-sans tracking-widest uppercase text-olive-dark bg-accent px-2 py-1 shadow-md">
                  {String(idx + 1).padStart(2, '0')} // Gallery
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
