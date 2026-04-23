"use client";

import Link from "next/link";
import { useState } from "react";
import MenuOverlay from "./MenuOverlay";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <MenuOverlay isOpen={isOpen} setIsOpen={setIsOpen} />
      
      <header className="fixed top-0 left-0 w-full z-[90] py-6 md:py-8 bg-transparent pointer-events-none mix-blend-difference">
        <div className="container mx-auto px-4 md:px-12 flex items-center justify-between">
          <Link 
            href="/" 
            onClick={() => setIsOpen(false)}
            className="text-[8vw] md:text-4xl font-logo uppercase tracking-widest hover:text-accent transition-colors leading-none pointer-events-auto text-[#f4f3ed]"
          >
            GOVI
          </Link>
          
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex flex-col justify-center items-center w-[10vw] h-[10vw] sm:w-12 sm:h-12 md:w-14 md:h-14 z-[100] pointer-events-auto group"
            aria-label="Toggle Menu"
          >
            <span className={`w-[7vw] sm:w-7 md:w-8 h-[2px] md:h-1 bg-[#f4f3ed] block rounded-full transition-all duration-300 ease-out ${isOpen ? 'rotate-45 translate-y-[2vw] sm:translate-y-[2px]' : '-translate-y-[1.5vw] sm:-translate-y-1.5'} group-hover:bg-accent`}></span>
            <span className={`w-[7vw] sm:w-7 md:w-8 h-[2px] md:h-1 bg-[#f4f3ed] block rounded-full transition-all duration-300 ease-out ${isOpen ? '-rotate-45 -translate-y-[2vw] sm:-translate-y-[2px]' : 'translate-y-[1.5vw] sm:translate-y-1.5'} group-hover:bg-accent`}></span>
          </button>
        </div>
      </header>
    </>
  );
}

