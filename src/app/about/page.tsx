import Image from 'next/image';
import { teamMembers } from '@/data/teamMembers';
import { AwardsBadges } from '@/components/sections/AwardsBadges';
import { CTABanner } from '@/components/sections/CTABanner';
import { Card } from '@/components/ui/Card';
import { Target, Zap, Users, Shield, Globe, Award } from 'lucide-react';

export const metadata = {
  title: 'About SCLADE',
  description: 'SCLADE is a business and technology advisory firm working with startups and growth-stage companies to help them build strong foundations and scale sustainably.',
};

export default function AboutPage() {
  const values = [
    { icon: Target, title: 'Practical Advisory', desc: 'Hands-on, outcome-driven guidance — not generic consulting.' },
    { icon: Zap, title: 'Execution Focus', desc: 'We don\'t just plan — we help you execute and scale.' },
    { icon: Users, title: 'Founder-Centric', desc: 'We work closely with founders and leadership teams.' },
    { icon: Shield, title: 'Tech + Business', desc: 'Business and technology expertise under one roof.' },
    { icon: Globe, title: 'Long-term Partners', desc: 'We build lasting partnerships, not one-off engagements.' },
    { icon: Award, title: 'Structured Clarity', desc: 'Clear, structured advisory rather than generic consulting.' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-center">
            About SCLADE
          </h1>
          <p className="text-xl text-center text-gray-400 max-w-3xl mx-auto">
            Business and technology advisory for startups and growth-stage companies.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
             <h2 className="text-4xl font-serif font-bold text-primary-dark mb-6">
               Building strong foundations for scale
             </h2>
             <p className="text-text-secondary text-lg leading-relaxed mb-6">
               SCLADE is a business and technology advisory firm working with startups and growth-stage companies to help them build strong foundations and scale sustainably.
             </p>
             <p className="text-text-secondary text-lg leading-relaxed mb-6">
               We work closely with founders and leadership teams to bring clarity across business strategy, technology decisions, and execution.
             </p>
             <p className="text-text-secondary text-lg leading-relaxed">
               Our approach is practical, hands-on, and outcome-driven. We partner with businesses through strategy, build, and scale phases.
             </p>
          </div>
          <div className="w-full md:w-1/2 relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
             <Image 
               src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?w=800&q=80" 
               alt="SCLADE Advisory" 
               fill 
               className="object-cover"
             />
          </div>
        </div>
      </section>

      {/* Values / Why SCLADE */}
      <section className="py-20 bg-bg-light">
        <div className="container mx-auto px-4 max-w-7xl">
           <h2 className="text-4xl font-serif font-bold text-center mb-16">Why SCLADE</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {values.map((val) => (
               <Card key={val.title} className="p-8 group hover:border-t-4 hover:border-t-accent-primary transition-all">
                  <val.icon className="w-10 h-10 text-accent-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{val.title}</h3>
                  <p className="text-text-secondary">{val.desc}</p>
               </Card>
             ))}
           </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
           <h2 className="text-4xl font-serif font-bold mb-6">Who We Work With</h2>
           <p className="text-text-secondary text-lg max-w-3xl mx-auto leading-relaxed">
             Startups, digital-first businesses, and growth-stage companies looking to strengthen strategy, technology, and execution. We work with founders and leadership teams who value clarity, structure, and outcome-driven partnerships.
           </p>
        </div>
      </section>

      {/* Team/Leadership */}
      <section className="py-20 bg-bg-light">
        <div className="container mx-auto px-4 max-w-7xl">
           <h2 className="text-4xl font-serif font-bold text-center mb-16">Our Leadership</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {teamMembers.map((member) => (
               <div key={member.name} className="group text-center">
                 <div className="relative w-full aspect-[3/4] mb-6 overflow-hidden rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500">
                    <Image src={member.image} alt={member.name} fill className="object-cover" />
                 </div>
                 <h3 className="text-xl font-bold bg-bg-light inline-block relative z-10 px-2">{member.name}</h3>
                 <p className="text-accent-primary font-medium text-sm mb-2">{member.role}</p>
                 <p className="text-text-muted text-sm px-4">{member.bio}</p>
               </div>
             ))}
           </div>
        </div>
      </section>
      
      <AwardsBadges />
      <CTABanner />
    </>
  );
}
