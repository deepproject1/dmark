import React from 'react';
import useCourses from '../../hooks/useCourses';


const AboutUs = () => {
  const { backgroundImage, title, breadcrumbs } = useCourses();

  const values = [
    {
      title: 'Our Vision',
      text: 'At Learnfree, we envision a world where learning is accessible to everyone, regardless of their location, background, or circumstances. We strive to break barriers and make education a transformative and inclusive experience for all.',
    },
    {
      title: 'A Commitment to Excellence',
      text: 'We are dedicated to providing top-quality education. Our team collaborates with industry experts and educators to curate courses that meet the highest standards, ensuring our learners receive valuable and up-to-date knowledge.',
    },
    {
      title: 'Empowering Learners',
      text: 'We believe in the transformative power of education. Learnfree is designed to empower individuals to pursue their passions, advance their careers, and acquire new skills in a dynamic and supportive environment.',
    },
    {
      title: 'Innovation in Learning',
      text: 'Embracing technology, we offer innovative learning methods and tools. From interactive modules to live sessions, we’re committed to providing a cutting-edge learning experience that fosters engagement and knowledge retention.',
    },
    {
      title: 'Community-Centric Approach',
      text: 'Learnfree is more than just courses; it’s a vibrant community. We encourage collaboration, discussion, and knowledge sharing among learners, fostering an environment of growth and camaraderie.',
    },
    {
      title: 'Diverse and Inclusive Education',
      text: 'We celebrate diversity in perspectives, cultures, and ideas. Our diverse course offerings cater to various interests and skill levels, ensuring that everyone finds a learning path that resonates with them.',
    },
    {
      title: 'Continuous Improvement',
      text: 'We are always evolving. Feedback from our learners helps us continually enhance our platform, ensuring it remains dynamic, responsive, and aligned with the evolving needs of our users.',
    },
  ];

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

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Intro */}
          <div className="text-center mb-12">
            <h6 className="text-sm uppercase text-gray-500 mb-2">About Us</h6>
            <h1 className="text-4xl font-bold text-orange-500 mb-4">Welcome to Learnfree</h1>
            <p className="text-gray-700 text-lg">
              At Learnfree, we believe in accessible, innovative learning experiences that adapt to your schedule and learning style. Join us in embracing the future of education and unlock your potential with our immersive online courses.
            </p>
            <p className="text-gray-700 text-lg mt-4">
              Welcome to Learnfree, where learning knows no boundaries. Our mission is to empower individuals worldwide through accessible and innovative education. Here's what sets us apart:
            </p>
          </div>

          {/* Values Grid */}
          <div className="space-y-8">
            {values.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition-all"
              >
                <h3 className="text-2xl font-semibold text-orange-500 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Thank You Note */}
          <div className="mt-12 text-center">
            <p className="text-lg font-medium text-gray-800">
              Thank you for being a part of Learnfree. Together, let's embark on a journey of lifelong learning and growth.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
