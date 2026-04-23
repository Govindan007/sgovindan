"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Link from "next/link";

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [formStatus, setFormStatus] = useState<"IDLE" | "SUBMITTING" | "SUCCESS" | "ERROR">("IDLE");

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("SUBMITTING");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");
    
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      if (res.ok) {
        setFormStatus("SUCCESS");
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus("ERROR");
      }
    } catch (err) {
      setFormStatus("ERROR");
    }
  };

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Cinematic Split Text Reveal for main header
      const chars = headlineRef.current?.querySelectorAll(".char");
      if (chars) {
        gsap.fromTo(chars, 
          { y: 150, opacity: 0, rotate: 15 },
          { 
            y: 0, 
            opacity: 1, 
            rotate: 0,
            stagger: 0.02, 
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%", 
            }
          }
        );
      }

      // 2. Reveal Link Grids
      const linkRows = linksRef.current?.querySelectorAll(".footer-link-row");
      if (linkRows) {
        gsap.fromTo(linkRows,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: linksRef.current,
              start: "top 80%",
            }
          }
        );
      }

    }, containerRef);
    return () => ctx.revert();
  }, []);

  const headline = "LET'S BUILD";
  
  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/govindan-s-94aaa9290", external: true },
    { name: "GitHub", href: "https://github.com/Govindan007", external: true },
    { name: "Email", href: "mailto:sgovindan077@gmail.com", external: true },
  ];

  const internalLinks = [
    { name: "Projects", href: "/projects", external: false },
    { name: "Experience", href: "/experience", external: false },
    { name: "Resume", href: "/resume/govindan resume s6 final.pdf", external: true },
  ];

  return (
    <footer id="contact" ref={containerRef} className="relative w-full min-h-screen bg-olive-dark text-background pt-32 pb-12 px-6 md:px-12 flex flex-col justify-between overflow-hidden z-20 rounded-t-[3rem] -mt-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      
      {/* Top Banner section */}
      <div className="w-full flex-1 flex flex-col pt-12 md:pt-24 z-10 relative" style={{ containerType: 'inline-size' }}>
        <h2 
          ref={headlineRef} 
          className="text-[8.5cqw] md:text-[9.5vw] font-heading font-black leading-[0.85] tracking-tighter uppercase mb-4 flex flex-col w-full"
        >
          <div className="flex flex-wrap gap-x-[3vw] mb-2 md:mb-4">
            <div className="flex">
              {"LET'S".split('').map((char, i) => (
                <span key={`w1-${i}`} className="char inline-block relative">{char}</span>
              ))}
            </div>
            <div className="flex">
              {"BUILD".split('').map((char, i) => (
                <span key={`w2-${i}`} className="char inline-block relative">{char}</span>
              ))}
            </div>
          </div>
          <div className="flex overflow-hidden relative">
            <span className="char inline-block text-transparent" style={{ WebkitTextStroke: "1.5px var(--color-background)" }}>TOGETHER.</span>
          </div>
        </h2>
        
        <p className="font-serif italic text-[4cqw] sm:text-xl md:text-3xl text-background/70 max-w-2xl mt-12 md:mt-24 leading-relaxed">
          Ready to turn aggressive engineering and bleeding-edge analytics into premium digital reality? Drop a line.
        </p>
        
        <form onSubmit={handleFormSubmit} className="mt-8 flex flex-col gap-6 max-w-xl w-full relative z-10 pointer-events-auto bg-background/5 border border-accent/20 p-5 sm:p-8 md:p-10 rounded-[2rem] backdrop-blur-md shadow-[0_10px_40px_rgba(204,255,0,0.1)]">
          <h3 className="text-accent text-[clamp(1rem,6cqw,1.5rem)] sm:text-2xl font-heading font-black mb-2 tracking-normal sm:tracking-widest uppercase border-b border-accent/20 pb-4 break-words">
            COMMUNICATION LINK
          </h3>
          <div className="flex flex-col md:flex-row gap-6">
            <input type="text" name="name" placeholder="YOUR NAME" required className="bg-transparent border-b border-background/20 text-background placeholder:text-background/50 py-3 w-full focus:outline-none focus:border-accent transition-colors font-sans uppercase tracking-widest text-[4cqw] sm:text-xs rounded-none" />
            <input type="email" name="email" placeholder="YOUR EMAIL" required className="bg-transparent border-b border-background/20 text-background placeholder:text-background/50 py-3 w-full focus:outline-none focus:border-accent transition-colors font-sans uppercase tracking-widest text-[4cqw] sm:text-xs rounded-none" />
          </div>
          <textarea name="message" placeholder="MESSAGE" required rows={3} className="bg-transparent border-b border-background/20 text-background placeholder:text-background/50 py-3 w-full focus:outline-none focus:border-accent transition-colors resize-none font-sans uppercase tracking-widest text-[4cqw] sm:text-xs rounded-none"></textarea>
          <button type="submit" disabled={formStatus === "SUBMITTING" || formStatus === "SUCCESS"} className="self-start mt-4 bg-accent text-olive-dark hover:bg-background hover:text-olive-dark disabled:opacity-50 disabled:hover:bg-accent px-10 py-4 font-bold uppercase tracking-widest text-[4cqw] sm:text-xs transition-colors duration-300">
            {formStatus === "IDLE" ? "TRANSMIT" : formStatus === "SUBMITTING" ? "SENDING..." : formStatus === "SUCCESS" ? "DELIVERED" : "ERROR, RETRY"}
          </button>
        </form>
      </div>

      {/* Grid of Links */}
      <div ref={linksRef} className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16 mt-24 mb-32 z-10">
        
        {/* Left Col: Internal Navigation block */}
        <div className="flex flex-col border-t border-background/20">
          <p className="text-accent uppercase font-bold tracking-widest text-xs mb-8 mt-4 pt-4">Explore</p>
          {internalLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={() => !link.external && window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="footer-link-row group relative py-6 border-b border-background/10 flex items-center justify-between overflow-hidden"
            >
              <span className="relative z-10 text-[8cqw] sm:text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight group-hover:-skew-x-12 group-hover:text-olive-dark transition-all duration-500">
                {link.name}
              </span>
              <span className="relative z-10 text-3xl opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-olive-dark transition-all duration-500 ease-out">
                →
              </span>
              {/* background fill sweep */}
              <div className="absolute inset-0 bg-accent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-0"></div>
            </Link>
          ))}
        </div>

        {/* Right Col: Social & Contact */}
        <div className="flex flex-col border-t border-background/20">
          <p className="text-accent uppercase font-bold tracking-widest text-xs mb-8 mt-4 pt-4">Connect</p>
          {socialLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              target={link.external ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="footer-link-row group relative py-6 border-b border-background/10 flex items-center justify-between overflow-hidden"
            >
              <span className="relative z-10 text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight group-hover:-skew-x-12 group-hover:text-olive-dark transition-all duration-500">
                {link.name}
              </span>
              {/* The arrow is angled up to imply an external link jump */}
              <span className="relative z-10 text-3xl opacity-0 translate-y-8 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 group-hover:-translate-y-1 group-hover:text-olive-dark transition-all duration-500 ease-out flex items-center">
                ↗
              </span>
              {/* background fill sweep from right to left */}
              <div className="absolute inset-0 bg-accent transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-0"></div>
            </a>
          ))}
        </div>
      </div>

      {/* Extreme Bottom Bar */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between pt-8 border-t border-background/20 font-sans uppercase font-bold text-xs md:text-sm tracking-widest text-background/50 z-10">
        <span className="mb-2 md:mb-0">© {new Date().getFullYear()} Govindan S.</span>
        <span className="text-left md:text-right">Architected & Engineered in India.</span>
      </div>

      {/* Massive subtle background Signature */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-screen pointer-events-none opacity-[0.03] flex justify-center z-0 overflow-hidden" style={{ bottom: '-15%' }}>
        <h1 className="text-[30vw] md:text-[40vw] font-signature text-background whitespace-nowrap">Govindan</h1>
      </div>

    </footer>
  );
}
