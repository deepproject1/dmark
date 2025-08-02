import React from "react";
import useCourses from "../hooks/useCourses";

const RefundPolicy = () => {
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
    <div className="container-xxl py-20">
      <div className="container mx-auto px-4">
        <div className="row g-5">
          <div className="col-lg-12 wow fadeInUp" data-wow-delay="0.3s">
            <h6 className="section-title bg-white text-start pe-3 text-orange-500 font-semibold mb-2">
              Policy
            </h6>
            <h1 className="mb-6 text-[#fb873f] font-bold text-4xl">
              Learn Free Refund Policy
            </h1>
            <p className="mb-8 text-gray-700">
              We want you to be completely satisfied with your purchase. Please review our refund policy below.
            </p>

            <div className="bg-orange-50 p-6 rounded-md mb-10">
              <h4 className="mb-4 text-2xl font-semibold">Key Points:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>14-day money-back guarantee for all paid courses</li>
                <li>No refunds after 14 days from purchase</li>
                <li>Refunds processed within 7-10 business days</li>
                <li>Course access revoked upon refund approval</li>
              </ul>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-3">Eligibility for Refunds</h3>
              <p className="mb-3 text-gray-700">You may be eligible for a full refund under the following circumstances:</p>
              <ul className="list-disc list-inside space-y-1 mb-4 text-gray-700">
                <li>You request a refund within 14 days of purchase</li>
                <li>You have completed less than 20% of the course content</li>
                <li>The course doesn't meet your expectations (with explanation)</li>
                <li>Technical issues that we cannot resolve within 48 hours</li>
              </ul>
              <p className="mb-3 text-gray-700">Refunds will not be granted if:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>You have completed more than 20% of the course content</li>
                <li>You're requesting after 14 days of purchase</li>
                <li>You've downloaded substantial course materials</li>
                <li>You simply changed your mind without attempting the course</li>
              </ul>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-4">Refund Process</h3>
              <ol className="list-decimal list-inside space-y-6 text-gray-700">
                <li>
                  <strong>Submit Refund Request</strong>
                  <p>Email us at{' '}
                    <a href="mailto:refunds@LearnFree.com" className="text-blue-600 underline">
                      refunds@LearnFree.com
                    </a>{' '}
                    with your purchase details and reason for refund.
                  </p>
                </li>
                <li>
                  <strong>Review Period</strong>
                  <p>Our team will review your request within 2 business days. We may contact you for additional information.</p>
                </li>
                <li>
                  <strong>Approval/Denial</strong>
                  <p>You'll receive notification of our decision via email. Approved refunds will be processed immediately.</p>
                </li>
                <li>
                  <strong>Refund Processing</strong>
                  <p>Approved refunds will be credited to your original payment method within 7-10 business days.</p>
                </li>
              </ol>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-4">Special Circumstances</h3>
              <h5 className="mt-6 mb-2 text-xl font-semibold">Duplicate Purchases</h5>
              <p className="mb-4 text-gray-700">
                If you accidentally purchased the same course twice, contact us immediately for a full refund of the duplicate purchase.
              </p>

              <h5 className="mt-6 mb-2 text-xl font-semibold">Course Cancellations</h5>
              <p className="mb-4 text-gray-700">
                In the rare event we cancel a course you've purchased, you'll receive a full refund automatically.
              </p>

              <h5 className="mt-6 mb-2 text-xl font-semibold">Subscription Services</h5>
              <p className="text-gray-700">
                For subscription-based services, you may cancel anytime but refunds are only available for the current billing period if canceled within 3 days of charge.
              </p>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-4">Non-Refundable Items</h3>
              <p className="mb-4 text-gray-700">The following are not eligible for refunds:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Free courses or promotional items</li>
                <li>Certification exam fees (once scheduled)</li>
                <li>Downloadable resources purchased separately</li>
                <li>Gift course purchases after redemption</li>
              </ul>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-4">Refund Methods</h3>
              <p className="mb-3 text-gray-700">
                Refunds will be issued to the original payment method used for purchase. If this isn't possible, we may issue store credit or use an alternative method at our discretion.
              </p>
              <p className="mb-3 text-gray-700">Processing times vary by payment provider:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Credit/Debit Cards: 5-7 business days</li>
                <li>PayPal: 3-5 business days</li>
                <li>Bank Transfers: 7-10 business days</li>
              </ul>
            </div>

            <div className="bg-orange-50 p-6 rounded-md mb-10">
              <h4 className="mb-4 text-2xl font-semibold">Need Help?</h4>
              <p className="mb-3 text-gray-700">
                If you have questions about our refund policy or need assistance with a refund request, please contact our support team at{' '}
                <a href="mailto:support@LearnFree.com" className="text-blue-600 underline">
                  support@LearnFree.com
                </a>{' '}
                or through our{' '}
                <a href="contact.html" className="text-blue-600 underline">
                  contact form
                </a>.
              </p>
              <p className="text-gray-700">
                We typically respond to all inquiries within 24 hours on business days.
              </p>
            </div>

            <div className="mt-6 text-gray-600 text-sm">
              <p><strong>Last Updated:</strong> [04/07/2025]</p>
              <p>Learn Free reserves the right to modify this refund policy at any time. Any changes will be posted on this page.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default RefundPolicy;