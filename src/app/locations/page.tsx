import Link from 'next/link';
import { locations } from '@/data/locations';

export const metadata = {
  title: 'Top Rated Web Developer Locations | Sivanandh Dev Portfolio',
  description: 'Helping businesses across Chennai, India, and 200+ global locations in the US, UK, Canada, and Australia scale their digital presence with top-rated web development.',
};

export default function LocationsListPage() {
  const local = locations.filter(l => l.type === 'local');
  const international = locations.filter(l => l.type === 'international');

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-7xl font-heading font-black mb-8 leading-tight">
            Our <span className="text-[#FFD700]">Web Development Reach</span>
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-text-secondary leading-relaxed">
            From local businesses in Chennai and Coimbatore to global enterprises in London and New York, Sivanandh Dev provides premium digital solutions that rank and convert.
          </p>
        </header>

        <section className="mb-32">
          <h2 className="text-3xl font-heading font-bold mb-12 text-white border-b border-[#FFD700] pb-2 inline-block">
            Professional Web Developer India - Local Locations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
             {local.map(l => (
               <Link key={l.slug} href={`/locations/${l.slug}`} className="p-4 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl hover:border-[#FFD700] hover:text-[#FFD700] transition-all">
                  Freelance Developer in {l.name}
               </Link>
             ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-heading font-bold mb-12 text-white border-b border-[#FFD700] pb-2 inline-block">
            Hire Remote Web Developer India - International Locations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
             {international.map(l => (
               <Link key={l.slug} href={`/locations/${l.slug}`} className="p-4 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl hover:border-[#FFD700] hover:text-[#FFD700] transition-all">
                  Hire Developer from India for {l.name}
               </Link>
             ))}
          </div>
        </section>
      </div>
    </main>
  );
}
