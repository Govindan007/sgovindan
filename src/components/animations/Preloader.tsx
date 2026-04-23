"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [complete, setComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  // SVG Circle Math
  const radius = 140;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    // System lock
    document.body.style.overflow = "hidden";

    const timeout = setTimeout(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setComplete(true);
          document.body.style.overflow = "";
        }
      });

      const targetProps = { val: 0 };

      // Make sure the circle starts empty
      if (circleRef.current) {
        gsap.set(circleRef.current, { strokeDashoffset: circumference });
      }

      // Initial text fade
      gsap.fromTo(textRef.current, 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 1, ease: "power3.out" }
      );

      tl.to(targetProps, {
        val: 100,
        duration: 2.8, // Smooth circular draw
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.innerText = `${Math.round(targetProps.val)}%`;
          }
          if (circleRef.current) {
            const offset = circumference - (targetProps.val / 100) * circumference;
            gsap.set(circleRef.current, { strokeDashoffset: offset });
          }
        }
      })
      // The violent pull-away exit
      .to([textRef.current, circleRef.current, counterRef.current], { 
        scale: 1.4, 
        opacity: 0, 
        duration: 0.6, 
        ease: "power3.in" 
      }, "+=0.2")
      .to(containerRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
      }, "-=0.2");
    }, 100);

    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, [circumference]);

  if (complete) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-olive-dark flex flex-col items-center justify-center pointer-events-auto overflow-hidden">
       {/* Ambient Overlay Layer */}
       <div className="absolute inset-0 bg-background/5 pointer-events-none mix-blend-overlay"></div>

       {/* Radial Loader Container */}
       <div className="relative flex flex-col items-center justify-center">
         
         <div className="relative flex items-center justify-center w-[300px] h-[300px]">
           {/* SVG Ring Background */}
           <svg width="300" height="300" className="absolute transform -rotate-90 pointer-events-none">
             <circle 
               cx="150" cy="150" r={radius} 
               stroke="rgba(244, 243, 237, 0.05)" // background color super low opacity
               strokeWidth="2" 
               fill="none" 
             />
             {/* Animated Progress Ring */}
             <circle 
               ref={circleRef}
               cx="150" cy="150" r={radius} 
               stroke="#CCFF00" // accent color
               strokeWidth="6" 
               fill="none" 
               strokeDasharray={circumference}
               strokeDashoffset={circumference}
               strokeLinecap="round"
               style={{ filter: "drop-shadow(0px 0px 8px rgba(204,255,0,0.4))" }}
             />
           </svg>
           
           {/* Center Typography */}
           <h1 ref={textRef} className="font-logo text-6xl md:text-8xl text-background tracking-widest relative z-10" style={{ textShadow: "0px 0px 30px rgba(244,243,237,0.1)" }}>
             GOVI
           </h1>
         </div>

         {/* Counter Below */}
         <p ref={counterRef} className="mt-8 text-accent font-sans font-bold tracking-[0.4em] text-sm md:text-base">
           0%
         </p>
         
       </div>
    </div>
  );
}
