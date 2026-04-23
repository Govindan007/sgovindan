"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const projects = [
  {
    idx: "01",
    title: "ENTCE-X",
    role: "Lead Developer (Agentic AI & Cybersecurity)",
    date: "Jan 2026 – Apr 2026",
    bgColor: "bg-olive-dark",
    textColor: "text-background",
    accentColor: "text-accent",
    points: [
      { subtitle: "Agentic Architecture", text: "Architected an autonomous AI agent system for network intrusion analysis, capable of independent threat reasoning and automated response execution." },
      { subtitle: "Kernel-Level Monitoring", text: "Integrated eBPF probes to capture low-level kernel events, providing deep visibility into system calls and network traffic." },
      { subtitle: "High-Performance Backend", text: "Developed a distributed system using Go and Python, leveraging gRPC for low-latency communication between probes and the agentic control plane." },
      { subtitle: "Modern Dashboard", text: "Built a real-time monitoring interface with Next.js and Tailwind CSS to visualize AI-driven security insights." }
    ]
  },
  {
    idx: "02",
    title: "CAMPUS JOBS",
    role: "Full-Stack Developer",
    date: "Production Live",
    bgColor: "bg-background",
    textColor: "text-olive-dark",
    accentColor: "text-olive-mid",
    points: [
      { subtitle: "Problem-Solution", text: "Developed a micro-gig economy platform connecting campus staff with students for short-term tasks, fostering a self-sustaining internal ecosystem." },
      { subtitle: "Security & Trust", text: "Implemented domain-restricted access (@adishankara.ac.in) and Supabase Row Level Security (RLS) to ensure a trusted environment." },
      { subtitle: "Architecture", text: "Utilized Next.js, TypeScript, and Supabase to build role-based dashboards, automated notifications, and one-click application tracking." }
    ]
  },
  {
    idx: "03",
    title: "NOVUS '26",
    role: "Lead Technical Architect",
    date: "Live Event Engine",
    bgColor: "bg-olive-mid",
    textColor: "text-background",
    accentColor: "text-accent",
    points: [
      { subtitle: "Scale", text: "Built a custom, high-concurrency web-based gaming engine for the Novus 2026 technical fest." },
      { subtitle: "Crisis Management", text: "Solely managed the platform during a 2-hour high-traffic live window, resolving real-time bottlenecks and ensuring a seamless experience for 100+ simultaneous participants." },
      { subtitle: "Tech", text: "Leveraged Next.js and Supabase for real-time task synchronization and leaderboard updates." }
    ]
  },
  {
    idx: "04",
    title: "MIND MATE",
    role: "Lead Developer",
    date: "Campus Portal",
    bgColor: "bg-olive-dark",
    textColor: "text-background",
    accentColor: "text-accent",
    points: [
      { subtitle: "Conceptual Design", text: "Created an anonymous mental health support portal for the campus community, featuring a secure interface for students to seek guidance." },
      { subtitle: "Admin Ecosystem", text: "Built a specialized counselor/admin dashboard using Firebase and Next.js for real-time responses and case management." }
    ]
  },
  {
    idx: "05",
    title: "INKSPIRE",
    role: "MERN Stack Developer (Intern Project)",
    date: "Blog Platform",
    bgColor: "bg-accent",
    textColor: "text-olive-dark",
    accentColor: "text-olive-dark",
    points: [
      { subtitle: "Full-Stack Implementation", text: "Engineered a content-rich entertainment blog platform using the MERN stack (MongoDB, Express, React, Node.js)." },
      { subtitle: "Backend Mastery", text: "Focused on developing robust RESTful APIs and secure authentication flows to handle dynamic content delivery." }
    ]
  }
];

export default function ProjectStack() {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section ref={containerRef} className="relative w-full text-background overflow-visible pb-32 bg-olive-dark">
      
      {/* Massive Intro Header */}
      <div className="w-full h-screen flex flex-col items-center justify-center sticky top-0 z-0 px-6 text-center">
        <h1 className="text-[12vw] sm:text-6xl md:text-[12vw] font-heading font-black uppercase tracking-tighter leading-[0.85] text-transparent w-full" style={{ WebkitTextStroke: "2px var(--color-background)" }}>
          THE ARSENAL
        </h1>
        <p className="mt-8 text-accent font-sans font-bold tracking-[0.5em] uppercase text-xs md:text-base">Architected Systems & Core Infrastructure</p>
      </div>

      {/* The Parallax Stacking Grid */}
      <div className="container mx-auto px-4 md:px-12 relative z-10 pt-[80vh]">
        <div className="flex flex-col relative w-full mb-[20vh]">
          {projects.map((proj, idx) => (
            <div 
              key={idx} 
              className={`sticky w-full min-h-[70vh] rounded-[2rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between overflow-hidden p-8 md:p-16 ${proj.bgColor} ${proj.textColor}`}
              style={{ 
                top: `calc(10vh + ${idx * 40}px)`, 
                marginBottom: '10vh',
                zIndex: idx + 10,
                containerType: 'inline-size'
              }}
            >
              {/* Top Banner Data */}
              <div className="flex flex-col md:flex-row md:items-start justify-between w-full border-b border-current/20 pb-8 mb-8 gap-6 relative z-10">
                <div className="w-full">
                  <h2 className="text-[clamp(2rem,10cqw,6rem)] font-heading font-black tracking-tighter uppercase leading-[0.9]">
                    {proj.title}
                  </h2>
                  <h3 className={`mt-4 text-[4.5cqw] sm:text-lg md:text-2xl font-serif italic font-bold ${proj.accentColor}`}>
                    {proj.role}
                  </h3>
                </div>
                <div className={`text-[3.5cqw] sm:text-xs tracking-widest uppercase font-bold px-4 py-2 border rounded-full self-start ${proj.bgColor === 'bg-background' ? 'border-olive-dark/20 text-olive-dark' : 'border-background/20 text-background/80'}`}>
                  {proj.date}
                </div>
              </div>

              {/* Engineering Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-16 md:gap-y-12 h-full content-start">
                {proj.points.map((pt, i) => (
                  <div key={i} className="flex flex-col group">
                    <span className={`text-[3.5cqw] sm:text-xs uppercase tracking-widest font-black mb-2 opacity-80 ${proj.accentColor}`}>
                      /// {pt.subtitle}
                    </span>
                    <p className={`font-sans text-[4cqw] sm:text-sm md:text-lg leading-relaxed ${proj.bgColor === 'bg-olive-dark' ? 'text-background/80' : 'opacity-90'}`}>
                      {pt.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Subtle background index marker */}
              <div className="absolute -bottom-10 -right-10 text-[20vw] leading-none font-heading font-black opacity-5 pointer-events-none select-none">
                {proj.idx}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
