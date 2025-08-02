import React from 'react';
import useCourses from '../hooks/useCourses';

const FAQItem = ({ question, answer }) => (
  <div className="mb-4">
    <div className="font-semibold text-lg text-gray-800">{question}</div>
    <div className="mt-2 text-gray-600">{answer}</div>
  </div>
);

const FAQCategory = ({ title, faqs }) => (
  <div className="mb-10">
    <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
    {faqs.map((faq, index) => (
      <FAQItem key={index} question={faq.question} answer={faq.answer} />
    ))}
  </div>
);

const FAQs = () => {
    const { backgroundImage, title, breadcrumbs } = useCourses();
  return (
    <>
     {/* Header Section */}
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
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <h6 className="text-sm font-medium text-left text-orange-500 bg-white px-2 inline-block mb-2">Support</h6>
        <h1 className="text-3xl font-bold mb-4 text-[#fb873f]">Frequently Asked Questions</h1>
        <p className="mb-6 text-gray-700">
          Find quick answers to common questions about Learnfree. If you don't find what you're looking for,
          please <a href="contact.html" className="text-blue-500 underline">contact our support team</a>.
        </p>

        {/* Categories */}
        <FAQCategory
          title="Account & Registration"
          faqs={[
            {
              question: 'How do I create an account on Learnfree?',
              answer: `Click on the "Sign Up" button at the top right of any page. You'll need to provide your name, email address, and create a password. After verification, your account will be ready to use.`,
            },
            {
              question: 'I forgot my password. How can I reset it?',
              answer: `On the login page, click "Forgot Password" and enter your registered email address. You'll receive a password reset link via email. This link will be valid for 24 hours.`,
            },
            {
              question: 'Can I change my account email address?',
              answer: `Yes, you can change your email address from your account settings. You'll need to verify the new email address before it becomes active.`,
            },
          ]}
        />

        <FAQCategory
          title="Courses & Learning"
          faqs={[
            {
              question: 'How do I enroll in a course?',
              answer: `Browse our course catalog, select the course you're interested in, and click "Enroll Now." For free courses, you'll get immediate access. Paid courses require payment before access is granted.`,
            },
            {
              question: 'Can I download course materials?',
              answer: `Some courses offer downloadable materials (marked with a download icon). These are for personal use only and cannot be shared or distributed.`,
            },
            {
              question: 'How long do I have access to a course?',
              answer: `Once enrolled, you have lifetime access to free courses. For paid courses, access duration is specified on the course page (typically 1 year or lifetime).`,
            },
            {
              question: 'Do you offer certificates upon course completion?',
              answer: `Yes, most courses offer a certificate of completion. You'll need to complete all required modules and pass any assessments to qualify.`,
            },
          ]}
        />

        <FAQCategory
          title="Payments & Refunds"
          faqs={[
            {
              question: 'What payment methods do you accept?',
              answer: `We accept all major credit/debit cards, PayPal, and select regional payment methods. All transactions are securely processed.`,
            },
            {
              question: 'What is your refund policy?',
              answer: `We offer a 14-day refund policy for paid courses if you're not satisfied. Refund requests must be made through our support system with your purchase details.`,
            },
            {
              question: "I was charged but didn't get course access. What should I do?",
              answer: `First check your email (including spam folder) for access instructions. If you still can't access the course, contact our support team with your payment receipt.`,
            },
          ]}
        />

        <FAQCategory
          title="Technical Support"
          faqs={[
            {
              question: 'What are the system requirements?',
              answer: (
                <div>
                  <p>Learnfree works on most modern browsers (Chrome, Firefox, Safari, Edge) on both desktop and mobile devices. We recommend:</p>
                  <ul className="list-disc list-inside ml-4">
                    <li>Latest browser version</li>
                    <li>Stable internet connection (minimum 2Mbps for video)</li>
                    <li>Enable JavaScript and cookies</li>
                  </ul>
                </div>
              ),
            },
            {
              question: "Videos won't play. What can I do?",
              answer: (
                <div>
                  <p>Try these troubleshooting steps:</p>
                  <ol className="list-decimal list-inside ml-4">
                    <li>Refresh your browser</li>
                    <li>Clear browser cache and cookies</li>
                    <li>Try a different browser</li>
                    <li>Check your internet connection</li>
                    <li>Disable any ad-blockers or VPNs</li>
                  </ol>
                  <p>If issues persist, contact our support team.</p>
                </div>
              ),
            },
            {
              question: 'Can I access courses on mobile devices?',
              answer: `Yes! Learnfree is fully responsive and works on smartphones and tablets. We also have iOS and Android apps available for download.`,
            },
          ]}
        />

        <FAQCategory
          title="Other Questions"
          faqs={[
            {
              question: 'Do you offer team or enterprise plans?',
              answer: (
                <span>
                  Yes, we offer special pricing for teams and organizations. Contact our sales team at{' '}
                  <a href="mailto:sales@LearnFree.com" className="text-blue-500 underline">sales@LearnFree.com</a> for more information.
                </span>
              ),
            },
            {
              question: 'How can I become an instructor?',
              answer: (
                <span>
                  We're always looking for qualified instructors! Visit our{' '}
                  <a href="instructors.html" className="text-blue-500 underline">Become an Instructor</a> page to learn about our requirements and application process.
                </span>
              ),
            },
            {
              question: 'Where can I provide feedback or suggestions?',
              answer: (
                <span>
                  We welcome your feedback! You can use the feedback form in your account dashboard or email us directly at{' '}
                  <a href="mailto:feedback@LearnFree.com" className="text-blue-500 underline">feedback@LearnFree.com</a>.
                </span>
              ),
            },
          ]}
        />

        <div className="text-center mt-10">
          <h4 className="text-xl font-semibold mb-2">Still need help?</h4>
          <p className="mb-4 text-gray-700">Our support team is available 24/7 to assist you.</p>
          <a href="/contact" className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 transition">Contact Support</a>
        </div>
      </div>
    </div>
    </>
  );
};

export default FAQs;
