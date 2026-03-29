"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import aboutImg from "../../../about.png";

export default function About() {
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current && imageRef.current) {
      gsap.fromTo(textRef.current, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
      gsap.fromTo(imageRef.current, 
        { x: -50, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <section className="min-h-screen pt-32 pb-20 container mx-auto px-4 flex flex-col justify-center bg-black">
      <h1 className="text-4xl md:text-6xl font-heading font-black mb-16 text-center text-white">
        About <span className="text-[#FFD700]">Me</span>
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        {/* Image Area */}
        <div ref={imageRef} className="relative group">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] relative transition-transform duration-500 hover:scale-105 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700]">
            <Image 
              src={aboutImg} 
              alt="Sivanandh C C" 
              fill 
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              placeholder="blur" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80"></div>
          </div>
        </div>

        {/* Content Area */}
        <div ref={textRef} className="flex flex-col relative space-y-6 md:space-y-8">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">Crafting Digital Realities</h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed border-l-2 border-[#FFD700] pl-6">
            I am a full stack developer specializing in building scalable web applications, complete product experiences, and high-performance business solutions. I work across frontend, backend, cloud deployment, and design to deliver exactly what drives value.
          </p>

          <div className="mt-8 space-y-4 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl">
             <h3 className="text-xl font-bold font-heading text-white border-b border-[rgba(255,255,255,0.05)] pb-3 mb-4">Technical Arsenal</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm font-mono text-text-secondary">
               <div>
                 <span className="text-white block mb-1 font-bold">Frontend</span>
                 React, Next.js, HTML, CSS, JavaScript, TailwindCSS
               </div>
               <div>
                 <span className="text-white block mb-1 font-bold">Backend</span>
                 Node.js, PHP, Laravel
               </div>
               <div>
                 <span className="text-white block mb-1 font-bold">Database & Cloud</span>
                 MongoDB, SQL, AWS, GCP
               </div>
               <div>
                 <span className="text-white block mb-1 font-bold">Tools & Payments</span>
                 Razorpay, CCAvenue, AJAX
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
