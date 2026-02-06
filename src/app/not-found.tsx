import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary-dark flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-9xl font-bold font-display text-accent-primary opacity-20">404</h1>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
           <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-6">Page Not Found</h2>
           <p className="text-xl text-gray-400 mb-8 max-w-md">We couldn't find the page you were looking for. It might have been moved or doesn't exist.</p>
           <Link 
             href="/" 
             className="inline-flex items-center justify-center h-12 px-8 text-base font-medium text-primary-dark bg-accent-primary hover:bg-accent-light transition-colors duration-200 rounded"
           >
             Return Home
           </Link>
        </div>
      </div>
    </div>
  );
}
