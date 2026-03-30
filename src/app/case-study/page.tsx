"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from 'next/link';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudyPage() {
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
      <header className="mb-20 text-center">
        <h1 className="text-4xl md:text-7xl font-heading font-black mb-6 text-white leading-tight">
          Real-World <span className="text-[#FFD700]">Web Development Case Studies</span>
        </h1>
        <p className="max-w-3xl mx-auto text-text-secondary text-lg md:text-xl leading-relaxed">
          Detailed breakdowns of how I help businesses in Chennai, India and worldwide achieve measurable growth through fast, SEO-optimized, and conversion-focused web solutions.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-16 gap-10 max-w-7xl mx-auto mb-32">
        {projects.map((p) => (
          <article key={p.id} className="project-card group">
            <div className={`bg-[rgba(255,255,255,0.02)] rounded-3xl p-1 shadow-2xl transition-all duration-500 border border-[rgba(255,255,255,0.05)] group-hover:border-[#FFD700] flex flex-col h-full`}>
              {p.imageUrl && (
                <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-8">
                  <Image src={p.imageUrl} alt={`${p.title} - Case Study by Sivanandh Dev`} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>
                </div>
              )}

              <div className="px-8 pb-8 flex flex-col flex-grow">
                <header>
                  <h2 className="text-3xl font-bold font-heading mb-4 text-white group-hover:text-[#FFD700] transition-colors leading-tight">
                    {p.title}
                  </h2>
                </header>

                <div className="mb-6 space-y-4">
                  <div>
                    <h3 className="text-[#FFD700] text-sm uppercase tracking-widest font-bold mb-2">The Challenge</h3>
                    <p className="text-text-secondary leading-relaxed border-l-2 border-[#FFD700]/30 pl-4">
                      {p.description}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-[#FFD700] text-sm uppercase tracking-widest font-bold mb-2">Key Result</h3>
                    <div className="flex items-start gap-3 bg-[rgba(255,215,0,0.05)] p-4 rounded-xl border border-[rgba(255,215,0,0.1)]">
                      <svg className="w-6 h-6 text-[#FFD700] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <p className="text-white font-medium">{p.result}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-[rgba(255,255,255,0.05)] flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t: string, idx: number) => (
                      <span key={idx} className="text-[10px] font-mono uppercase tracking-widest bg-black text-[#FFD700] px-3 py-1.5 rounded-full border border-[rgba(255,215,0,0.2)]">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <Link href={`/case-study/${p.id}`} className="flex-1 sm:flex-none text-center bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-[#FFD700] transition-colors whitespace-nowrap">
                      Read Detailed Case Study
                    </Link>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-[rgba(255,215,0,0.1)] text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all" title="View Live Website">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="bg-[rgba(255,255,255,0.02)] p-12 md:p-20 rounded-[40px] border border-[rgba(255,255,255,0.05)] max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-heading font-black mb-12 text-center text-white">
          Why My <span className="text-[#FFD700]">Case Studies</span> Matter for Your Business
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg">
          <div className="space-y-4">
             <h3 className="text-[#FFD700] font-bold text-xl">1. Local Expertise in Chennai</h3>
             <p className="text-text-secondary leading-relaxed">I understand the Chennai business market and the specific keywords needed to rank locally, ensuring your business reaches the right customers in Tamil Nadu.</p>
          </div>
          <div className="space-y-4">
             <h3 className="text-[#FFD700] font-bold text-xl">2. High-Performance Architecture</h3>
             <p className="text-text-secondary leading-relaxed">Every case study features projects built with Next.js and secure cloud deployments, ensuring 99.9% uptime and lightning-fast page loads.</p>
          </div>
          <div className="space-y-4">
             <h3 className="text-[#FFD700] font-bold text-xl">3. Lead Generation Outcomes</h3>
             <ul className="space-y-3">
               <li className="flex items-center gap-3"><CheckCircle2 className="text-[#FFD700]" size={20} /> Low Search Engine Visibility</li>
               <li className="flex items-center gap-3"><CheckCircle2 className="text-[#FFD700]" size={20} /> Complex User Navigation</li>
               <li className="flex items-center gap-3"><CheckCircle2 className="text-[#FFD700]" size={20} /> Poor Load Times ({'>'}5 seconds)</li>
               <li className="flex items-center gap-3"><CheckCircle2 className="text-[#FFD700]" size={20} /> Zero Lead Tracking Logic</li>
             </ul>
          </div>
          <div className="space-y-4 text-text-secondary leading-relaxed pt-8 border-t border-[rgba(255,255,255,0.05)] md:pt-0 md:border-t-0">
             <p>From schema markup to semantic HTML, my technical SEO practices are the reason my clients see a 40%+ increase in search visibility.</p>
          </div>
        </div>
      </section>
    </section>
  );
}
