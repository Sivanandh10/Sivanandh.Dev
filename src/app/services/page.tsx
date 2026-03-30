"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: "Full Stack Development", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
  { name: "eCommerce Development", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { name: "Web Applications", icon: "M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" },
  { name: "UI UX & Graphic Design", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { name: "SEO and SMO", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" },
  { name: "Payment Integration", icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { name: "Cloud Deployment", icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" }
];

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray('.service-card') as HTMLElement[];
    gsap.fromTo(cards, 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%"
        }
      }
    );

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -5, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-black">
      <h1 className="text-4xl md:text-6xl font-heading font-black mb-6 text-center text-white">
        Professional <span className="text-[#FFD700]">Website Development Services</span> in India
      </h1>
      <p className="max-w-3xl mx-auto text-center text-text-secondary mb-16 text-lg">
        Providing high-performance, SEO-optimized digital solutions as a freelance web developer in Chennai. I specialize in building fast, scalable, and secure websites for startups, small businesses, and international brands.
      </p>
      
      <div 
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto pb-10"
      >
        <div className="service-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-colors duration-300 relative group overflow-hidden">
          <div className="w-14 h-14 rounded bg-black border border-[rgba(255,215,0,0.2)] flex items-center justify-center mb-6 text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading mb-3 text-white">Business Website Development</h3>
          <p className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
            I create professional, fast, and SEO-friendly business websites in Chennai that help companies establish a strong online presence and convert visitors into loyal customers.
          </p>
        </div>

        <div className="service-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-colors duration-300 relative group overflow-hidden">
          <div className="w-14 h-14 rounded bg-black border border-[rgba(255,215,0,0.2)] flex items-center justify-center mb-6 text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading mb-3 text-white">E-commerce Solutions</h3>
          <p className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
            Build secure and scalable online stores with seamless payment integration. As an e-commerce developer in India, I focus on user experience and high conversion rates.
          </p>
        </div>

        <div className="service-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-colors duration-300 relative group overflow-hidden">
          <div className="w-14 h-14 rounded bg-black border border-[rgba(255,215,0,0.2)] flex items-center justify-center mb-6 text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading mb-3 text-white">Custom Web Applications</h3>
          <p className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
            Developing complex, high-performance web applications using React and Next.js. I provide remote full stack developer services for international clients worldwide.
          </p>
        </div>

        <div className="service-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-colors duration-300 relative group overflow-hidden">
          <div className="w-14 h-14 rounded bg-black border border-[rgba(255,215,0,0.2)] flex items-center justify-center mb-6 text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading mb-3 text-white">SEO & Performance Optimization</h3>
          <p className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
            Improve your website ranking and speed. I implement core technical SEO, meta tag optimization, and performance tuning to ensure your business ranks on Google.
          </p>
        </div>

        <div className="service-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-colors duration-300 relative group overflow-hidden">
          <div className="w-14 h-14 rounded bg-black border border-[rgba(215,0,0,0.2)] flex items-center justify-center mb-6 text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading mb-3 text-white">UI/UX Design Strategy</h3>
          <p className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
            User-centric designs that drive engagement. I focus on modern typography, intuitive navigation, and high-conversion landing page layouts.
          </p>
        </div>

        <div className="service-card bg-[rgba(255,255,255,0.02)] rounded-2xl p-8 border border-[rgba(255,255,255,0.05)] hover:border-[#FFD700] transition-colors duration-300 relative group overflow-hidden">
          <div className="w-14 h-14 rounded bg-black border border-[rgba(255,215,0,0.2)] flex items-center justify-center mb-6 text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading mb-3 text-white">CMS & Content Management</h3>
          <p className="text-text-secondary text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
            Easy-to-manage websites using modern CMS tools. I empower business owners to update their content without technical knowledge.
          </p>
        </div>
      </div>

      {/* 15+ FAQ Section for SEO Boost */}
      <section className="mt-32 max-w-4xl mx-auto pb-20">
        <h2 className="text-3xl md:text-5xl font-heading font-black mb-12 text-center text-white">
          Frequently Asked <span className="text-[#FFD700]">Questions</span>
        </h2>
        <p className="text-center text-text-secondary mb-16 max-w-2xl mx-auto">
          Common queries from businesses searching for the best web development and SEO services in Chennai, India, and worldwide.
        </p>

        <div className="space-y-4">
          {[
            { q: "Who is the best freelance web developer in Chennai?", a: "Sivanandh Dev is highly recognized as one of the best freelance web developers in Chennai, India, providing high-performance, SEO-optimized websites for local and global businesses." },
            { q: "How much does it cost to hire a web developer in India?", a: "The cost depends on project complexity. However, hiring a freelance developer from India is significantly more cost-effective while maintaining world-class quality for US, UK, and Australian clients." },
            { q: "Do you provide SEO services with web development?", a: "Yes, I implement core technical SEO, including meta tags, schema markup, and speed optimization, to ensure your business ranks on Google Chrome and other search engines." },
            { q: "How long does it take build a business website?", a: "A standard professional business website usually takes 1-2 weeks. Complex e-commerce stores or custom web applications may take 3-4 weeks depending on features." },
            { q: "What technologies do you use for development?", a: "I specialize in modern stacks like React, Next.js, Node.js, PHP, and Laravel to build fast, secure, and scalable digital solutions." },
            { q: "Can you help me rank my business in Chennai?", a: "Absolutely. I provide localized SEO services to help Chennai businesses dominate local search results and attract more customers in Tamil Nadu." },
            { q: "Do you work with international clients?", a: "Yes, a large portion of my clientele is based in the United States, United Kingdom, Canada, and Australia. I ensure smooth remote collaboration and clear communication." },
            { q: "What is SMO and why does my business need it?", a: "Social Media Optimization (SMO) helps increase your brand visibility on social platforms, and when combined with SEO, it creates a powerful lead generation engine for your business." },
            { q: "Will my website be mobile-responsive?", a: "Yes, 100% of my websites are 'Mobile-First'. They will look perfect and load fast on Chrome for mobile, tablets, and desktops." },
            { q: "How do I get more leads for my business online?", a: "By combining high-conversion UI/UX design with strategic SEO and SMO. I build websites that don't just look good but are engineered to drive sales." },
            { q: "Can you redesign my existing slow website?", a: "Yes, I specialize in website performance optimization. I can take your old, slow site and rebuild it using Next.js for lightning-fast speeds." },
            { q: "Do you provide website maintenance?", a: "Yes, I offer ongoing maintenance and security updates to ensure your digital asset remains secure and up-to-date with the latest technologies." },
            { q: "How do I start a project with you?", a: "Simply head to the Contact page or send me a message on Instagram/LinkedIn. We'll start with a free consultation to understand your business goals." },
            { q: "Which is the best platform for e-commerce in 2026?", a: "For custom scalable stores, Next.js combined with a headless CMS or a robust Laravel backend is often the best choice for speed and SEO in 2026." },
            { q: "Why is website speed important for SEO?", a: "Google uses page speed as a ranking factor. A fast-loading site provides a better user experience, reduces bounce rates, and directly improves your search engine ranking." }
          ].map((faq, index) => (
            <details key={index} className="group bg-[rgba(255,215,0,0.02)] rounded-2xl border border-[rgba(255,255,255,0.05)] open:border-[#FFD700] transition-all overflow-hidden">
              <summary className="flex items-center justify-between p-6 cursor-none list-none text-white font-bold group-hover:text-[#FFD700] transition-colors">
                <span className="pr-10">{index + 1}. {faq.q}</span>
                <svg className="w-5 h-5 text-[#FFD700] transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div className="px-6 pb-6 text-text-secondary leading-relaxed border-t border-[rgba(255,255,255,0.05)] pt-4">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
