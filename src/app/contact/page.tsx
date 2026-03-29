"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (formRef.current && infoRef.current) {
      gsap.fromTo(formRef.current, 
        { x: -50, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
      );
      gsap.fromTo(infoRef.current, 
        { x: 50, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.4 }
      );
    }
  }, []);

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Sivanandh!\n\nMy name is ${name}.\nEmail: ${email}\n\n${message}`;
    window.open(`https://wa.me/919342446559?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="min-h-screen pt-32 pb-20 container mx-auto px-4 flex flex-col justify-center bg-black">
      <h1 className="text-4xl md:text-6xl font-heading font-black mb-16 text-center text-white">
        Let's <span className="text-[#FFD700]">Connect</span>
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
        {/* Contact Form */}
        <div ref={formRef} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-2xl p-8 md:p-10 relative overflow-hidden group">
          <h2 className="text-2xl font-heading font-bold mb-8 text-white">Send a Message</h2>
          
          <form className="space-y-8" onSubmit={handleWhatsApp}>
            <div className="relative group/input">
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="peer w-full bg-transparent border-b border-[rgba(255,255,255,0.2)] focus:border-[#FFD700] outline-none py-3 text-white placeholder-transparent transition-colors duration-300" placeholder="Name" required />
              <label htmlFor="name" className="absolute left-0 top-3 text-text-secondary text-base transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FFD700] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#FFD700] pointer-events-none">Full Name</label>
            </div>
            
            <div className="relative group/input">
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="peer w-full bg-transparent border-b border-[rgba(255,255,255,0.2)] focus:border-[#FFD700] outline-none py-3 text-white placeholder-transparent transition-colors duration-300" placeholder="Email" required />
              <label htmlFor="email" className="absolute left-0 top-3 text-text-secondary text-base transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FFD700] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#FFD700] pointer-events-none">Email Address</label>
            </div>
            
            <div className="relative group/input">
              <textarea id="message" rows={4} value={message} onChange={e => setMessage(e.target.value)} className="peer w-full bg-transparent border-b border-[rgba(255,255,255,0.2)] focus:border-[#FFD700] outline-none py-3 text-white placeholder-transparent transition-colors duration-300 resize-none" placeholder="Message" required></textarea>
              <label htmlFor="message" className="absolute left-0 top-3 text-text-secondary text-base transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FFD700] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#FFD700] pointer-events-none">Your Message</label>
            </div>
            
            <button type="submit" className="w-full relative inline-flex items-center justify-center px-8 py-4 font-bold text-black transition-all duration-200 bg-[#FFD700] cursor-none rounded-full hover:bg-white">
              <span className="relative flex items-center gap-2">
                Let's Begin
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              </span>
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div ref={infoRef} className="flex flex-col space-y-12 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-xl font-heading font-bold text-white mb-4">Contact Details</h3>
              <ul className="space-y-4 text-text-secondary">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#FFD700]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  +91 9342446559
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#FFD700]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  sivanandhcc.contact@gmail.com
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-heading font-bold text-white mb-4">Location</h3>
              <p className="text-text-secondary flex items-start gap-3">
                <svg className="w-5 h-5 text-[#FFD700] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Chennai, Tamil Nadu, India
              </p>
            </div>
          </div>
          
          <div className="bg-[rgba(255,215,0,0.05)] border-l-4 border-l-[#FFD700] rounded-r-xl p-6">
            <p className="text-white font-medium flex gap-3 text-lg leading-relaxed">
               <span className="text-[#FFD700] font-black text-2xl leading-none">"</span>
               Available anytime for projects. Lifetime support provided for minor fixes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
