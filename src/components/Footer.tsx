"use client";

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.05)] bg-black pt-16 pb-8 text-center md:text-left">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <Link href="/" className="text-3xl font-heading font-black tracking-tighter text-white inline-flex items-center gap-1 mb-4">
              <span className="text-[#FFD700]">S</span>
              <span className="text-[#FFD700]">C</span>
            </Link>
            <p className="text-text-secondary max-w-sm mt-4">
              Digital Business Architect & Developer. I build clean, fast, and scalable digital products that drive real business growth.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-text-secondary hover:text-[#FFD700] transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-text-secondary hover:text-[#FFD700] transition-colors">About</Link></li>
              <li><Link href="/projects" className="text-text-secondary hover:text-[#FFD700] transition-colors">Projects</Link></li>
              <li><Link href="/case-study" className="text-text-secondary hover:text-[#FFD700] transition-colors">Case Study</Link></li>
              <li><Link href="/services" className="text-text-secondary hover:text-[#FFD700] transition-colors">Services</Link></li>
              <li><Link href="/locations" className="text-text-secondary hover:text-[#FFD700] transition-colors">Locations</Link></li>
              <li><Link href="/contact" className="text-text-secondary hover:text-[#FFD700] transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Socials</h4>
            <ul className="space-y-4">
              <li><a href="https://www.instagram.com/sivanandh.dev?igsh=YjR6ZTl1cWx4Y3M5" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-[#FFD700] transition-colors">Instagram</a></li>
              <li><a href="https://www.linkedin.com/in/sivanandhcc/" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-[#FFD700] transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com/Sivanandh10" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-[#FFD700] transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[rgba(255,255,255,0.05)] pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-text-secondary">
          <p>&copy; {new Date().getFullYear()} Sivanandh Dev. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Crafted with precision & logic.</p>
        </div>
      </div>
    </footer>
  );
}
