import { ContactForm } from '@/components/forms/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Nexus Tech',
  description: 'Get in touch with our team of experts.',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary-dark text-white pt-32 pb-20">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">Let's build something <span className="text-accent-primary">extraordinary</span>.</h1>
          <p className="text-xl text-gray-300 max-w-2xl">Ready to transform your digital presence? Our team is standing by to help you achieve your goals through innovative technology solutions.</p>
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
                      <a href="mailto:hello@nexustech.com" className="text-text-secondary hover:text-accent-primary transition-colors">hello@nexustech.com</a>
                      <p className="text-sm text-text-muted mt-1">We'll respond within 24 hours.</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      <Phone className="w-5 h-5 text-accent-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-dark mb-1">Call Us</h3>
                      <a href="tel:+15551234567" className="text-text-secondary hover:text-accent-primary transition-colors">+1 (555) 123-4567</a>
                      <p className="text-sm text-text-muted mt-1">Mon-Fri from 9am to 6pm EST.</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      <MapPin className="w-5 h-5 text-accent-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-dark mb-1">Visit Us</h3>
                      <p className="text-text-secondary">101 Tech Avenue, Suite 500<br/>San Francisco, CA 94105</p>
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
                 <h3 className="text-xl font-bold font-display mb-4">Why Partner with Nexus?</h3>
                 <ul className="space-y-3">
                   {['Award-winning design & development', 'Enterprise-grade security standards', 'Scalable, future-proof architecture', 'Dedicated support & maintenance'].map((item, i) => (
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

      {/* Map Section */}
      <section className="h-96 w-full bg-gray-200 relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0636841243!2d-122.39659368468202!3d37.78799497975765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807bedc517f5%3A0xe9c5b2a00c7f8a7e!2sSan%20Francisco%2C%20CA%2094105!5e0!3m2!1sen!2sus!4v1625686000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
        ></iframe>
      </section>
    </>
  );
}
