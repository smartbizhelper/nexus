import { ClientLogos } from '@/components/sections/ClientLogos';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTABanner } from '@/components/sections/CTABanner';

export const metadata = {
  title: 'Our Clients',
  description: 'Trusted by industry leaders across the globe.',
};

export default function ClientsPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-primary-dark text-white text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Clients</h1>
        <p className="text-xl text-gray-400">Partnering with visionaries to build the future.</p>
      </section>
      <ClientLogos />
      <Testimonials />
      <CTABanner />
    </>
  );
}
