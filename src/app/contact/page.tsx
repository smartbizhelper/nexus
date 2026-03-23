import { ContactForm } from '@/components/forms/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact | SCLADE',
  description: 'Connect with SCLADE for business strategy, technology advisory, and growth support. Schedule a consultation today.',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary-dark text-white pt-32 pb-20">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">Connect with <span className="text-accent-primary">SCLADE</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl">Ready to bring clarity to your strategy, technology, and growth? Our team is here to help you design, build, and scale with confidence.</p>
        </div>
      </section>

      <section className="py-20 bg-bg-light">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info Side */}
            <div>
               <h2 className="text-3xl font-display font-bold text-primary-dark mb-8">Get in Touch</h2>
               <div className="space-y-8 mb-12">
                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      <Mail className="w-5 h-5 text-accent-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-dark mb-1">Email Us</h3>
                      <a href="mailto:hello@sclade.com" className="text-text-secondary hover:text-accent-primary transition-colors">hello@sclade.com</a>
                      <p className="text-sm text-text-muted mt-1">We&apos;ll respond within 24 hours.</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      <Phone className="w-5 h-5 text-accent-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-dark mb-1">Call Us</h3>
                      <a href="tel:+1xxxxxxxxxx" className="text-text-secondary hover:text-accent-primary transition-colors">+1 (xxx) xxx-xxxx</a>
                      <p className="text-sm text-text-muted mt-1">Mon-Fri from 9am to 6pm.</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      <MapPin className="w-5 h-5 text-accent-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-dark mb-1">Location</h3>
                      <p className="text-text-secondary">Remote-first advisory firm<br/>Global reach</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      <Clock className="w-5 h-5 text-text-muted" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-dark mb-1">Office Hours</h3>
                      <p className="text-text-secondary">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-text-secondary">Saturday - Sunday: Closed</p>
                    </div>
                 </div>
               </div>

               <div className="bg-primary-dark text-white p-8 rounded-lg">
                 <h3 className="text-xl font-bold font-display mb-4">Why Partner with SCLADE?</h3>
                 <ul className="space-y-3">
                   {['Business and technology expertise under one roof', 'Practical and execution-focused approach', 'Founder-centric and long-term partnership mindset', 'Technology decisions aligned with business outcomes'].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-gray-300">
                       <span className="w-1.5 h-1.5 bg-accent-primary rounded-full" />
                       {item}
                     </li>
                   ))}
                 </ul>
               </div>
            </div>

            {/* Form Side */}
            <div>
               <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
