/* eslint-disable react/prop-types */
import React from 'react';
import useCourses from '../hooks/useCourses';

const TermsAndConditions = () => {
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
        <h6 className="text-lg font-semibold bg-white text-left pr-3">Legal</h6>
        <h1 className="text-3xl font-bold mb-6 text-[#fb873f]">Terms & Conditions</h1>

        <p className="mb-6">
          Welcome to Learnfree! These Terms & Conditions govern your use of our website and services. By accessing or
          using our platform, you agree to comply with these terms.
        </p>

        <Section title="1. Acceptance of Terms">
          By accessing or using Learnfree's services, you acknowledge that you have read, understood, and agree to be
          bound by these Terms & Conditions. If you do not agree, please refrain from using our services.
        </Section>

        <Section title="2. Account Registration">
          To access certain features, you may need to create an account. You agree to:
          <ul className="list-disc ml-6 mt-2">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Accept responsibility for all activities under your account</li>
          </ul>
        </Section>

        <Section title="3. User Responsibilities">
          You agree to use Learnfree responsibly and lawfully:
          <ul className="list-disc ml-6 mt-2">
            <li>Not to share your account with others</li>
            <li>Not to attempt unauthorized access to our systems</li>
            <li>Not to use our services for any illegal activities</li>
            <li>Not to upload harmful or inappropriate content</li>
          </ul>
        </Section>

        <Section title="4. Intellectual Property">
          All course materials, content, and platform technology are the property of Learnfree or its licensors. You are
          granted a limited, non-exclusive, non-transferable license to access the content for personal, non-commercial
          use only.
        </Section>

        <Section title="5. Course Access & Payments">
          <p>
            <strong>Free Courses:</strong> Available without payment but subject to these terms.
            <br />
            <strong>Paid Courses:</strong> Require payment before access. All fees are non-refundable unless otherwise stated.
          </p>
        </Section>

        <Section title="6. Refund Policy">
          We offer refunds only under specific circumstances within 14 days of purchase. To request a refund, contact
          our support team with your purchase details.
        </Section>

        <Section title="7. Service Modifications">
          Learnfree reserves the right to modify, suspend, or discontinue any aspect of our services at any time
          without prior notice.
        </Section>

        <Section title="8. Limitation of Liability">
          Learnfree shall not be liable for any indirect, incidental, special, or consequential damages resulting from
          your use of our services.
        </Section>

        <Section title="9. Privacy Policy">
          Your use of our services is also governed by our{' '}
          <a href="/privacy-policy" className="text-blue-600 underline">
            Privacy Policy
          </a>
          , which explains how we collect, use, and protect your information.
        </Section>

        <Section title="10. Termination">
          We may terminate or suspend your account and access to services at our sole discretion, without prior notice,
          for conduct that violates these terms or is harmful to other users.
        </Section>

        <Section title="11. Governing Law">
          These Terms & Conditions shall be governed by and construed in accordance with the laws of India, without
          regard to its conflict of law provisions.
        </Section>

        <Section title="12. Changes to Terms">
          We reserve the right to modify these terms at any time. Continued use of our services after changes
          constitutes acceptance of the new terms.
        </Section>

        <Section title="13. Contact Information">
          For questions about these Terms & Conditions, please contact us at{' '}
          <a href="mailto:LearnFree@gmail.com" className="text-blue-600 underline">
            LearnFree@gmail.com
          </a>.
        </Section>

        <p className="mt-10">
          <strong>Effective Date:</strong> [Insert Date]
        </p>
      </div>
    </div>
    </>
  );
};

// Reusable section component
const Section = ({ title, children }) => (
  <div className="mb-8">
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <div className="text-gray-700">{children}</div>
  </div>
);

export default TermsAndConditions;
