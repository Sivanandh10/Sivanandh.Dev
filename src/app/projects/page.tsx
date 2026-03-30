"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (projects.length === 0) return;

    const cards = gsap.utils.toArray('.project-card') as HTMLElement[];
    
    // Reveal Animation
    gsap.fromTo(cards, 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%"
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [projects]);

  return (
    <section className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-black" ref={containerRef}>
      <h1 className="text-4xl md:text-6xl font-heading font-black mb-6 text-center text-white">
        Web Development <span className="text-[#FFD700]">Case Studies</span> & Success Stories
      </h1>
      <p className="max-w-3xl mx-auto text-center text-text-secondary mb-16 text-lg">
        Explore how I've helped businesses in Chennai and worldwide scale their digital presence. Every project is a unique blend of high-performance code, strategic SEO, and high-converting UI/UX design.
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 gap-8 max-w-6xl mx-auto mb-24">
        {projects.map((p) => {
          const CardContent = (
            <div className={`project-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 relative overflow-hidden border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-all duration-300 group ${p.link ? 'cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,215,0,0.1)]' : ''} h-full flex flex-col`}>
              
              {p.imageUrl && (
                <div className="relative w-full h-56 md:h-64 mb-6 rounded-xl overflow-hidden border border-[rgba(255,255,255,0.05)]">
                  <Image src={p.imageUrl} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              )}

              <h2 className="text-2xl font-bold font-heading mb-3 text-white transition-colors group-hover:text-[#FFD700]">{p.title}</h2>
              <p className="text-text-secondary leading-relaxed mb-6 italic text-sm border-l-2 border-[#FFD700] pl-4">Business Solution: {p.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t: string, idx: number) => (
                  <span key={idx} className="text-xs font-mono uppercase tracking-wider bg-black text-[#FFD700] px-3 py-1.5 rounded border border-[rgba(255,215,0,0.2)]">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="pt-4 border-t border-[rgba(255,255,255,0.05)] text-sm text-text-secondary flex items-start gap-3 mt-auto">
                <svg className="w-5 h-5 text-[#FFD700] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span>Result: {p.result}</span>
              </div>
              
              {p.link && (
                <div className="absolute top-6 right-6">
                  <svg className="w-6 h-6 text-[#FFD700]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </div>
              )}
            </div>
          );

          if (p.link) {
            return (
              <a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                {CardContent}
              </a>
            );
          }
          
          return (
            <div key={p.id} className="h-full">
              {CardContent}
            </div>
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto text-left">
         <h3 className="text-2xl font-heading font-black mb-8 text-white border-b border-[#FFD700] pb-2 inline-block">My Project Philosophy</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
               <h4 className="text-[#FFD700] font-bold text-lg">1. Strategy First</h4>
               <p className="text-text-secondary text-sm">Every web project begins with understanding your business goals and target audience in Chennai or globally.</p>
            </div>
            <div className="space-y-4">
               <h4 className="text-[#FFD700] font-bold text-lg">2. Clean Execution</h4>
               <p className="text-text-secondary text-sm">Using lightweight frameworks like Next.js to ensure lightning-fast load times and perfect mobile responsiveness.</p>
            </div>
            <div className="space-y-4">
               <h4 className="text-[#FFD700] font-bold text-lg">3. SEO Built-in</h4>
               <p className="text-text-secondary text-sm">From semantic HTML to schema markup, meta optimization is baked into every line of code I write.</p>
            </div>
         </div>
      </div>
    </section>
  );
}
