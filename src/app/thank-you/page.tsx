import Link from 'next/link';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Thank You | Nexus Tech',
  description: 'Thank you for reaching out. We will get back to you soon.',
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-light px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark mb-4">
          Thank You!
        </h1>
        <p className="text-text-secondary text-lg mb-8 leading-relaxed">
          We&apos;ve received your message and will get back to you within 24 hours. In the meantime, feel free to explore our work.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <Button variant="primary" size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link href="/work">
            <Button variant="outline" size="lg">
              View Our Work
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
