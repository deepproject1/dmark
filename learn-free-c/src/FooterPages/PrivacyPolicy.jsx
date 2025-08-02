import React from 'react';
import useCourses from '../hooks/useCourses';

const PrivacyPolicy = () => {
    const { backgroundImage, title, breadcrumbs } = useCourses();
  return (
    <>
     <header
                className="relative flex items-center justify-center h-[40vh] bg-cover bg-center text-center text-white"
                style={{ backgroundImage }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-[#1a1d3a] opacity-80"></div>
        
                {/* Content */}
                <div className="relative z-10">
                  <h1 className="text-5xl md:text-7xl font-bold mb-2">{title}</h1>
        
                  {/* Breadcrumb Navigation */}
                  <nav aria-label="breadcrumb">
                    <ol className="flex items-center justify-center text-base">
                      {breadcrumbs.map((crumb, index) => (
                        <React.Fragment key={index}>
                          {crumb.href ? (
                            <li>
                              <a href={crumb.href} className="hover:underline">
                                {crumb.name}
                              </a>
                            </li>
                          ) : (
                            <li className="text-gray-300" aria-current="page">
                              {crumb.name}
                            </li>
                          )}
                          {index < breadcrumbs.length - 1 && (
                            <li className="mx-2" aria-hidden="true">
                              /
                            </li>
                          )}
                        </React.Fragment>
                      ))}
                    </ol>
                  </nav>
                </div>
              </header>
    <div className="container mx-auto py-12 px-4">
      <div className="w-full">
        <h6 className="text-lg font-semibold bg-white text-left pr-3">Privacy Policy</h6>
        <h1 className="text-3xl font-bold mb-6 text-[#fb873f]">Your Data is 100% Safe With Us</h1>

        <p className="mb-6">
          At Learnfree, we are committed to protecting your privacy and ensuring the security of your personal
          information. This Privacy Policy outlines our practices regarding data collection, use, and protection.
        </p>

        <Section title="1. No Data Sharing Policy">
          We do not share, sell, rent, or trade your personal information with any third parties for their promotional
          or commercial purposes. Your data remains exclusively with Learnfree and is used only for the purposes outlined in this policy.
        </Section>

        <Section title="2. Information We Collect">
          We only collect information necessary to provide our services, which may include:
          <ul className="list-disc ml-6 mt-2">
            <li>Account information (name, email address)</li>
            <li>Course progress and completion data</li>
            <li>Technical information (browser type, IP address for security purposes)</li>
          </ul>
        </Section>

        <Section title="3. How We Use Your Information">
          Your information is used solely for:
          <ul className="list-disc ml-6 mt-2">
            <li>Providing and improving our educational services</li>
            <li>Personalizing your learning experience</li>
            <li>Communicating important service updates</li>
            <li>Ensuring platform security and preventing fraud</li>
          </ul>
        </Section>

        <Section title="4. Data Security Measures">
          We implement robust security measures to protect your data:
          <ul className="list-disc ml-6 mt-2">
            <li>End-to-end encryption for all data transmissions</li>
            <li>Secure server infrastructure with regular security audits</li>
            <li>Limited access to personal data by authorized personnel only</li>
            <li>Regular security training for our team members</li>
          </ul>
        </Section>

        <Section title="5. No Tracking or Profiling">
          We do not engage in tracking user behavior across other websites or services. We do not create user profiles for advertising or marketing purposes.
        </Section>

        <Section title="6. Children's Privacy">
          We do not knowingly collect personal information from children under 13 without parental consent. If we become aware of such collection, we will take steps to remove the information.
        </Section>

        <Section title="7. Your Rights">
          You have the right to:
          <ul className="list-disc ml-6 mt-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal data</li>
            <li>Opt-out of communications</li>
          </ul>
        </Section>

        <Section title="8. Data Retention">
          We retain your personal information only for as long as necessary to provide our services and comply with legal obligations. When no longer needed, we securely delete or anonymize your data.
        </Section>

        <Section title="9. Changes to This Policy">
          We may update this Privacy Policy occasionally. We will notify you of significant changes through our platform or via email.
        </Section>

        <Section title="10. Contact Us">
          If you have any questions about this Privacy Policy or our data practices, please contact us at{' '}
          <a href="mailto:edu.learns85@gmail.com" className="text-blue-600 underline">edu.learns85@gmail.com</a>.
        </Section>

        <p className="mt-10">
          <strong>Last Updated:</strong> This policy was last updated on [Insert Date].
        </p>
      </div>
    </div>
    </>
  );
};

// Reusable Section Component
const Section = ({ title, children }) => (
  <div className="mb-8">
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-700">{children}</p>
  </div>
);

export default PrivacyPolicy;
