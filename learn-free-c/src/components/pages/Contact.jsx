import React from 'react';
import useCourses from '../../hooks/useCourses';

const Contact = () => {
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

    <div className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold inline-block bg-white px-3">Contact Us</h1>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <h5 className="text-xl font-semibold">Get In Touch</h5>
            <p className="text-gray-600">
              I'm happy to help! If you're looking for contact information or details about
              LearnFree's online free courses website for e-learning, I don't have real-time
              browsing capabilities to access current websites or specific contact details.
            </p>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-500 flex items-center justify-center rounded">
                <i className="fa fa-map-marker-alt text-white" />
              </div>
              <div>
                <h5 className="font-semibold">Office</h5>
                <p className="text-gray-600">Kolkata, West Bengal</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-500 flex items-center justify-center rounded">
                <i className="fa fa-phone-alt text-white" />
              </div>
              <div>
                <h5 className="font-semibold">Mobile</h5>
                <p className="text-gray-600">+91 6296491136</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-500 flex items-center justify-center rounded">
                <i className="fa fa-envelope-open text-white" />
              </div>
              <div>
                <h5 className="font-semibold">Email</h5>
                <p className="text-gray-600">edu.learns85@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block mb-1 font-medium">Your Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-1 font-medium">Your Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Your Email"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block mb-1 font-medium">Subject</label>
              <input
                type="text"
                id="subject"
                required
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Subject"
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-1 font-medium">Message</label>
              <textarea
                id="message"
                rows="5"
                required
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Leave a message here"
              />
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded hover:bg-orange-600 transition"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Back to Top Button */}
      <a
        href="#"
        className="fixed bottom-5 right-5 bg-orange-500 text-white p-3 rounded-full shadow hover:bg-orange-600 transition"
        aria-label="Back to Top"
      >
        <i className="bi bi-arrow-up" />
      </a>
    </div>
    </>
  );
};

export default Contact;