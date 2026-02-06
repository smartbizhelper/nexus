export const metadata = {
  title: 'Terms of Service | Nexus Tech',
  description: 'Terms and conditions for using our services.',
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-20 bg-bg-light">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-dark mb-6">Terms of Service</h1>
        <p className="text-text-secondary mb-12">Last Updated: October 24, 2023</p>

        <div className="prose prose-lg max-w-none text-text-secondary">
          <p>These Terms of Service ("Terms") constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Nexus Tech Solutions ("we," "us" or "our"), concerning your access to and use of the Nexus Tech website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").</p>
          
          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">1. Agreement to Terms</h2>
          <p>By accessing the Site, you agree that you have read, understood, and agree to be bound by all of these Terms of Service. If you do not agree with all of these Terms of Service, then you are expressly prohibited from using the Site and you must discontinue use immediately.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">2. Intellectual Property Rights</h2>
          <p>Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">3. User Representations</h2>
          <p>By using the Site, you represent and warrant that:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>All registration information you submit will be true, accurate, current, and complete.</li>
            <li>You will maintain the accuracy of such information and promptly update such registration information as necessary.</li>
            <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
            <li>You are not a minor in the jurisdiction in which you reside.</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">4. Prohibited Activities</h2>
          <p>You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">5. Limitation of Liability</h2>
          <p>In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site, even if we have been advised of the possibility of such damages.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">6. Contact Us</h2>
          <p>In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:</p>
          <address className="not-italic mt-4">
            Nexus Tech Solutions, Inc.<br/>
            101 Tech Avenue, Suite 500<br/>
            San Francisco, CA 94105<br/>
            legal@nexustech.com
          </address>
        </div>
      </div>
    </div>
  );
}
