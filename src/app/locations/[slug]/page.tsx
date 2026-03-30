import { Metadata } from 'next';
import { locations } from '@/data/locations';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return locations.map((location) => ({
    slug: location.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = locations.find((l) => l.slug === params.slug);
  if (!location) return {};

  const title = `Best Freelance Web Developer in ${location.name} | Hire Expert Help`;
  const description = `Looking for the best freelance web developer in ${location.name}? Sivanandh Dev provides high-performance, SEO-optimized, and conversion-focused web solutions for ${location.type === 'local' ? 'local businesses' : 'global brands'}. Hire an expert from India for your ${location.name} project.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://sivanandh.dev/locations/${location.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://sivanandh.dev/locations/${location.slug}`,
      type: 'website',
    },
  };
}

export default function LocationPage({ params }: Props) {
  const location = locations.find((l) => l.slug === params.slug);
  if (!location) notFound();

  const isLocal = location.type === 'local';

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <header className="mb-20">
          <h1 className="text-4xl md:text-7xl font-heading font-black mb-8 leading-tight">
            Freelance Web Developer in <span className="text-[#FFD700]">{location.name}</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed mb-8">
            {isLocal 
              ? `Helping businesses in ${location.name} dominate the local market with high-speed, SEO-optimized websites that convert visitors into customers. If you are a startup or small business in ${location.name}, let's build your digital success together.`
              : `Providing world-class remote web development services to clients across ${location.name}. I help global brands leverage high-performance Next.js and React architecture to scale their online presence effectively and affordably from India.`
            }
          </p>
          <div className="flex gap-4">
             <Link href="/contact" className="bg-[#FFD700] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
               Start Your Project
             </Link>
             <Link href="/case-study" className="border border-[#FFD700] text-[#FFD700] px-8 py-4 rounded-full font-bold hover:bg-[#FFD700]/10 transition-colors">
               View Case Studies
             </Link>
          </div>
        </header>

        <section className="mb-24">
          <h2 className="text-3xl font-heading font-bold mb-10 text-white border-b border-[#FFD700] pb-2 inline-block">
            Tailored Services for {location.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[rgba(255,255,255,0.02)] p-8 rounded-3xl border border-[rgba(255,255,255,0.05)]">
              <h3 className="text-xl font-bold mb-4 text-[#FFD700]">High-Performance Web Apps</h3>
              <p className="text-text-secondary text-sm">Building lightning-fast applications using Next.js, optimized specifically for users in {location.name} and beyond.</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.02)] p-8 rounded-3xl border border-[rgba(255,255,255,0.05)]">
              <h3 className="text-xl font-bold mb-4 text-[#FFD700]">E-commerce Specialist</h3>
              <p className="text-text-secondary text-sm">Scale your {location.name} based store with secure payment gateways and seamless user journeys.</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.02)] p-8 rounded-3xl border border-[rgba(255,255,255,0.05)]">
              <h3 className="text-xl font-bold mb-4 text-[#FFD700]">Core Technical SEO</h3>
              <p className="text-text-secondary text-sm">Ensuring your business ranks #1 in {location.name} search results through advanced semantic markup and performance tuning.</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.02)] p-8 rounded-3xl border border-[rgba(255,255,255,0.05)]">
              <h3 className="text-xl font-bold mb-4 text-[#FFD700]">Remote Development Partner</h3>
              <p className="text-text-secondary text-sm">Reliable, transparent, and high-quality remote collaboration for businesses across {location.name}.</p>
            </div>
          </div>
        </section>

        <section className="bg-[rgba(255,215,0,0.05)] p-12 rounded-[40px] border border-[rgba(255,215,0,0.1)] mb-20 text-center">
            <h2 className="text-3xl font-heading font-black mb-6">Ready to scale your business in {location.name}?</h2>
            <p className="text-text-secondary mb-10 text-lg">Join the list of successful brands that trust Sivanandh Dev for their critical web development and SEO needs.</p>
            <Link href="/contact" className="inline-block bg-[#FFD700] text-black px-12 py-5 rounded-full font-black text-xl hover:scale-110 transition-transform">
               Get a Free Quote for {location.name}
            </Link>
        </section>

        <footer className="pt-20 border-t border-[rgba(255,255,255,0.05)]">
           <h3 className="text-xl font-bold mb-8">Other Nearby Locations</h3>
           <div className="flex flex-wrap gap-x-6 gap-y-4">
              {locations.filter(l => l.type === location.type).slice(0, 15).map(l => (
                <Link key={l.slug} href={`/locations/${l.slug}`} className="text-sm text-text-secondary hover:text-[#FFD700] transition-colors">
                   Web Developer in {l.name}
                </Link>
              ))}
           </div>
        </footer>
      </div>
    </main>
  );
}
