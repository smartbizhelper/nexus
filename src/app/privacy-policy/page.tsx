export const metadata = {
  title: 'Privacy Policy | Nexus Tech',
  description: 'Our commitment to protecting your privacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-20 bg-bg-light">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-dark mb-6">Privacy Policy</h1>
        <p className="text-text-secondary mb-12">Last Updated: October 24, 2023</p>

        <div className="prose prose-lg max-w-none text-text-secondary">
          <p>At Nexus Tech, we are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at privacy@nexustech.com.</p>
          
          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">1. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on the Website, or otherwise contacting us.</p>
          <p>The personal information that we collect depends on the context of your interactions with us and the Website, the choices you make and the products and features you use. The personal information we collect can include the following:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Name and Contact Data. We collect your first and last name, email address, postal address, phone number, and other similar contact data.</li>
            <li>Credentials. We collect passwords, password hints, and similar security information used for authentication and account access.</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">2. How We Use Your Information</h2>
          <p>We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>To send you marketing and promotional communications.</li>
            <li>To send administrative information to you.</li>
            <li>To fulfill and manage your orders.</li>
            <li>To post testimonials.</li>
            <li>To deliver targeted advertising to you.</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">3. Sharing Your Information</h2>
          <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">4. Cookie Policy</h2>
          <p>We may use cookies and similar tracking technologies (like web beacons and pixels) to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">5. Contact Us</h2>
          <p>If you have questions or comments about this policy, you may email us at privacy@nexustech.com or by post to:</p>
          <address className="not-italic mt-4">
            Nexus Tech Solutions, Inc.<br/>
            101 Tech Avenue, Suite 500<br/>
            San Francisco, CA 94105<br/>
            United States
          </address>
        </div>
      </div>
    </div>
  );
}
