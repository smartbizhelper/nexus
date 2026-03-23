export const metadata = {
  title: 'Cookie Policy | SCLADE',
  description: 'How we use cookies and tracking technologies.',
};

export default function CookiePolicyPage() {
  return (
    <div className="pt-32 pb-20 bg-bg-light">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-dark mb-6">Cookie Policy</h1>
        <p className="text-text-secondary mb-12">Last Updated: October 24, 2023</p>

        <div className="prose prose-lg max-w-none text-text-secondary">
          <p>This Cookie Policy explains how SCLADE Advisory (&quot;we&quot;, &quot;us&quot;, and &quot;our&quot;) uses cookies and similar technologies to recognize you when you visit our website at sclade.com (&quot;Website&quot;). It explains what these technologies are and why we use them, as well as your rights to control our use of them.</p>
          
          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">1. What are cookies?</h2>
          <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">2. Why do we use cookies?</h2>
          <p>We use first and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Website for advertising, analytics and other purposes.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">3. Types of Cookies We Use</h2>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li><strong>Essential website cookies:</strong> These cookies are strictly necessary to provide you with services available through our Website.</li>
            <li><strong>Performance and functionality cookies:</strong> These cookies are used to enhance the performance and functionality of our Website but are non-essential to their use.</li>
            <li><strong>Analytics and customization cookies:</strong> These cookies collect information that is used either in aggregate form to help us understand how our Website is being used or to personalize our Website for you.</li>
            <li><strong>Advertising cookies:</strong> These cookies are used to make advertising messages more relevant to you.</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">4. How can I control cookies?</h2>
          <p>You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Manager. In addition, most advertising networks offer you a way to opt out of targeted advertising.</p>

          <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">5. Updates to this policy</h2>
          <p>We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.</p>
        </div>
      </div>
    </div>
  );
}
