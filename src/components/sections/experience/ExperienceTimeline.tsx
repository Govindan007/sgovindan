"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const experiences = [
  {
    company: "NextU Empower PVT LTD",
    role: "Frontend Systems Engineer (Intern)",
    date: "Apr 2025 - May 2025",
    desc: "Executed a comprehensive UI/UX overhaul utilizing Next.js. Completely re-engineered core navigation logic and frontend architecture to drastically reduce latency, delivering high-performance, production-ready scalability for the startup.",
    link: "/internships/Experience Letter- NextU Empower.pdf"
  },
  {
    company: "Google Developer Groups",
    role: "Lead Campus Organizer (ASIET)",
    date: "Sep 2025 - Present",
    desc: "Spearheading a massive technical community of over 800+ active members. Directed a multi-team technical coalition of 5 campus groups. Orchestrated immersive operations including a midnight 'Build with AI' hackathon, actively mitigating real-time network volatility to maintain strict zero-downtime.",
    // Link omitted for ongoing non-internship role, or add one if needed!
  },
  {
    company: "ICT Academy of Kerala",
    role: "Full Stack Developer (Intern)",
    date: "2025",
    desc: "Engineered robust MERN stack web architectures. Designed and deployed dynamic, fully authenticated RESTful platforms utilizing JWT logic, server-side Express routing, and React to deliver seamless content rendering.",
    link: "/internships/ict internship mern.pdf"
  },
  {
    company: "Facein Tech",
    role: "Cybersecurity Trainee",
    date: "2025",
    desc: "Executed deep packet traffic analysis and network reconnaissance. Mapped complex threat vectors using advanced scanning utilities (Nmap) and brute-forcing vectors to harden system resilience against targeted vulnerabilities.",
    link: "/internships/facein internship.jpeg"
  }
];

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Draw the vertical timeline line using scrub
      if (lineRef.current) {
        gsap.to(lineRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          }
        });
      }

      // 2. Animate items as they enter the viewport
      itemsRef.current.forEach((item, index) => {
        if (!item) return;
        const isLeft = index % 2 === 0;
        
        gsap.fromTo(item,
          { opacity: 0, x: isLeft ? -50 : 50, y: 50 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            }
          }
        );
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
     <section ref={containerRef} className="relative w-full pt-48 pb-32 bg-background overflow-hidden px-6 md:px-12 z-10">
       <div className="absolute top-0 right-0 pointer-events-none opacity-[0.03] transform translate-x-1/4 -translate-y-1/4 rotate-12">
          <h1 className="text-[25vw] md:text-[40vw] font-logo whitespace-nowrap">GOVI</h1>
       </div>

       <div className="max-w-7xl mx-auto flex flex-col items-center mb-32 relative z-10">
         <h2 className="text-[13vw] md:text-8xl lg:text-[7vw] font-heading font-black uppercase tracking-tighter text-olive-dark leading-none">
           THE <span className="text-transparent" style={{ WebkitTextStroke: "2px var(--color-olive-dark)" }}>JOURNEY</span>
         </h2>
       </div>

       <div className="relative max-w-5xl mx-auto z-10">
         {/* Background Static Line */}
         <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-[2px] bg-olive-mid/20 transform md:-translate-x-1/2"></div>
         {/* Animated Fill Line */}
         <div ref={lineRef} className="absolute left-3 md:left-1/2 top-0 bottom-0 w-[4px] bg-accent transform md:-translate-x-1/2 scale-y-0 origin-top shadow-[0_0_10px_rgba(204,255,0,0.5)]"></div>

         <div className="flex flex-col w-full gap-24 md:gap-32">
           {experiences.map((exp, idx) => {
             const isLeft = idx % 2 === 0;
             return (
               <div 
                 key={idx} 
                 ref={(el) => { itemsRef.current[idx] = el; }}
                 className={`w-full flex ${isLeft ? 'md:justify-start' : 'md:justify-end'} relative pl-12 md:pl-0`}
               >
                 {/* Timeline Dot */}
                 <div className="absolute left-3 md:left-1/2 top-0 w-6 h-6 rounded-full border-[6px] border-background bg-accent transform -translate-x-1/2 mt-2 z-20 shadow-[0_0_15px_rgba(204,255,0,0.5)]"></div>
                 
                 {/* Content Block */}
                 <div className={`md:w-[45%] flex flex-col gap-4 ${isLeft ? 'md:text-right md:items-end' : 'md:text-left md:items-start'}`}>
                   <span className="text-accent tracking-widest font-bold uppercase text-[3.5vw] sm:text-xs border border-accent/20 px-3 py-1 rounded bg-accent/5 backdrop-blur-md inline-block w-fit">
                     {exp.date}
                   </span>
                   <h3 className="text-[7vw] sm:text-3xl md:text-4xl font-heading font-black uppercase tracking-tight text-olive-dark text-balance">
                     {exp.company}
                   </h3>
                   <h4 className="text-[4.5vw] sm:text-xl md:text-2xl font-serif italic text-olive-mid font-semibold">
                     {exp.role}
                   </h4>
                   <p className="mt-2 text-[4vw] sm:text-base md:text-lg text-olive-dark/80 leading-relaxed font-sans">
                     {exp.desc}
                   </p>
                   {exp.link && (
                     <a 
                       href={exp.link} 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent hover:text-olive-dark hover:bg-accent border border-accent/30 px-6 py-4 rounded transition-all duration-300 w-fit"
                     >
                       View Credential ↗
                     </a>
                   )}
                 </div>

               </div>
             );
           })}
         </div>

       </div>
     </section>
  );
}
