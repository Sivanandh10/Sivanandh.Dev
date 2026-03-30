import Link from 'next/link';
import Image from 'next/image';
import heroImg from '../../hero.png';

export default function Home() {
  return (
    <section className="relative w-full h-[100dvh] overflow-hidden flex flex-col justify-center items-center bg-black text-center pt-24 pb-12">

      {/* Background Image Wrapper */}
      <div className="absolute inset-x-0 bottom-0 h-full z-0 pointer-events-none flex justify-center items-end opacity-40">
        <Image
          src={heroImg}
          alt="Sivanandh C C"
          className="object-cover object-top w-full h-full grayscale mix-blend-lighten"
          priority
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 flex flex-col items-center">
        <h2 className="text-[#FFD700] font-handwritten text-4xl sm:text-5xl mb-6 transform -rotate-2">
          Hello, I'm Sivanandh
        </h2>

        <h1 className="text-5xl md:text-7xl lg:text-9xl font-heading font-black tracking-tighter mb-2 md:mb-4 text-white leading-tight">
          Digital <span className="text-[#FFD700]">Business</span>
        </h1>
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-heading font-bold tracking-tighter mb-8 text-text-secondary leading-tight">
          Architect & Developer
        </h1>

        <p className="max-w-2xl text-lg md:text-2xl text-text-secondary mb-12 px-4">
          I build clean, fast, and scalable digital products that drive real business growth. No clutter, just strategy and execution.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 animate-slide-up delay-300 w-full sm:w-auto px-4">
          <Link href="/projects" className="group relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-bold text-black transition-all duration-300 bg-[#FFD700] cursor-none rounded-full hover:bg-white hover:scale-105">
            <span className="relative flex items-center gap-2">
              Success Projects
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </Link>

          <Link href="/contact" className="group relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-transparent border-2 border-[#FFD700] cursor-none rounded-full hover:bg-[rgba(255,215,0,0.1)] hover:scale-105">
            <span className="relative flex items-center gap-2">
              Build Business
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            </span>
          </Link>
        </div>

        {/* SEO Injection (Visually hidden but readable by search bots) */}
        <div className="sr-only">
          <h2>Best Web Developer in Chennai, Tamil Nadu, India</h2>
          <p>Looking to hire a web developer from India? I provide expert freelance web development services for international clients in the USA, UK, Canada, and Australia. Specializing in search engine optimization (SEO), social media optimization (SMO), and high-conversion business websites.</p>
        </div>
      </div>
    </section>
  );
}
