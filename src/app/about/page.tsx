import Image from 'next/image';
import { teamMembers } from '@/data/teamMembers';
import { AwardsBadges } from '@/components/sections/AwardsBadges';
import { CTABanner } from '@/components/sections/CTABanner';
import { Card } from '@/components/ui/Card';
import { Target, Zap, Users, Shield, Globe, Award } from 'lucide-react';

export const metadata = {
  title: 'About Us',
  description: 'We are Nexus Tech, a global software services company.',
};

export default function AboutPage() {
  const values = [
    { icon: Target, title: 'Precision', desc: 'We value accuracy in every line of code.' },
    { icon: Zap, title: 'Speed', desc: 'Rapid delivery without compromising quality.' },
    { icon: Users, title: 'Collaboration', desc: 'We work with you, not just for you.' },
    { icon: Shield, title: 'Integrity', desc: 'Transparency is at the core of our business.' },
    { icon: Globe, title: 'Global View', desc: 'Solutions designed for a connected world.' },
    { icon: Award, title: 'Excellence', desc: 'We strive for perfection in every project.' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-center">
            Innovative Solutions,<br/> Unmatched Excellence
          </h1>
          <p className="text-xl text-center text-gray-400 max-w-3xl mx-auto">
            We are a team of creative thinkers and builders, pushing through complexity to solve problems worth solving.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
             <h2 className="text-4xl font-serif font-bold text-primary-dark mb-6">
               Pushing through complexity
             </h2>
             <p className="text-text-secondary text-lg leading-relaxed mb-6">
               At Nexus Tech, we believe technology should be an enabler, not a bottleneck. Our mission is to simplify the complex digital landscape for enterprises, enabling them to focus on what they do best.
             </p>
             <p className="text-text-secondary text-lg leading-relaxed">
               Founded in 2010, we have grown from a small garage team to a global consultancy with over 500 experts across 4 continents.
             </p>
          </div>
          <div className="w-full md:w-1/2 relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
             <Image 
               src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?w=800&q=80" 
               alt="Our Mission" 
               fill 
               className="object-cover"
             />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-bg-light">
        <div className="container mx-auto px-4 max-w-7xl">
           <h2 className="text-4xl font-serif font-bold text-center mb-16">What makes us Unique?</h2>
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

      {/* Team/Founders */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
           <h2 className="text-4xl font-serif font-bold text-center mb-16">Our Leadership</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {teamMembers.map((member) => (
               <div key={member.name} className="group text-center">
                 <div className="relative w-full aspect-[3/4] mb-6 overflow-hidden rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500">
                    <Image src={member.image} alt={member.name} fill className="object-cover" />
                 </div>
                 <h3 className="text-xl font-bold bg-white inline-block relative z-10 px-2">{member.name}</h3>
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
