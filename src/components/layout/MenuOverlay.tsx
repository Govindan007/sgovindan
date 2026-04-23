"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "PROJECTS", href: "/projects" },
  { name: "EXPERIENCE", href: "/experience" },
  { name: "ABOUT", href: "/#about" },
  { name: "RESUME", href: "/resume/govindan resume s6 final.pdf", external: true },
  { name: "CONTACT", href: "#contact" }
];

export default function MenuOverlay({ isOpen, setIsOpen }: MenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    const tl = gsap.timeline();

    if (isOpen) {
      document.body.style.overflow = "hidden";
      
      tl.to(containerRef.current, {
        y: "0%",
        duration: 1.2,
        ease: "power4.inOut"
      })
      .fromTo(linksRef.current,
        { y: 150, opacity: 0, rotate: 5 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out"
        },
        "-=0.6"
      );
    } else {
      tl.to(linksRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power3.in"
      })
      .to(containerRef.current, {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          document.body.style.overflow = "";
        }
      }, "-=0.2");
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[80] bg-olive-dark text-background flex flex-col justify-center px-4 md:px-24 -translate-y-full"
    >
      <div className="absolute inset-0 bg-accent/5 pointer-events-none mix-blend-overlay"></div>
      
      <div className="flex flex-col gap-2 md:gap-8 relative z-10 w-full overflow-hidden py-12 lg:pl-16">
        {navLinks.map((link, idx) => {
          // Identify if the link is active
          const isActive = pathname === link.href || (link.href === "/#about" && pathname === "/");
          
          return (
            <div key={idx} className="overflow-hidden">
              <Link 
                href={link.href}
                onClick={handleLinkClick}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                ref={(el) => { linksRef.current[idx] = el; }}
                className={`group flex items-center gap-4 md:gap-8 w-fit text-[9vw] sm:text-5xl md:text-6xl lg:text-[6vw] font-heading font-black tracking-tighter uppercase leading-[0.85] transition-colors duration-500 hover:text-accent ${isActive ? 'text-accent' : 'text-background'}`}
                style={{ opacity: 0 }} // Starts hidden natively for GSAP
              >
                <span className="text-[4vw] sm:text-lg md:text-3xl font-serif italic text-olive-mid group-hover:text-background/50 transition-colors">0{idx + 1}</span>
                <span className="group-hover:translate-x-4 transition-transform duration-500 ease-out whitespace-nowrap">{link.name}</span>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Extreme Bottom Overlay Info */}
      <div className="absolute bottom-8 md:bottom-12 left-4 md:left-24 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12 font-sans text-[10px] sm:text-xs uppercase tracking-widest font-bold text-olive-mid">
        <a href="mailto:sgovindan077@gmail.com" className="hover:text-accent transition-colors break-all">sgovindan077@gmail.com</a>
        <span className="hidden md:block opacity-50">///</span>
        <div className="flex gap-6">
          <a href="https://github.com/Govindan007" target="_blank" className="hover:text-accent transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/govindan-s-94aaa9290" target="_blank" className="hover:text-accent transition-colors">LinkedIn</a>
        </div>
      </div>
    </div>
  );
}
