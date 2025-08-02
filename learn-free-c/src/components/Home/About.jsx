const About = () => {
  const features = [
    'Expert Instructors',
    'Live Interactive Sessions',
    'Comprehensive Course Catalog',
    'Community Engagement',
    'Personalized Learning Paths',
    'Certification and Recognition'
  ];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-1/2 h-96 relative">
            <img 
              src="https://i.ibb.co/WWSmYBNg/about.jpg" 
              alt="About Learnfree" 
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          
          <div className="lg:w-1/2">
            <h6 className="text-sm uppercase text-gray-500 mb-2">About Us</h6>
            <h1 className="text-3xl font-bold text-orange-500 mb-4">Welcome to Learnfree</h1>
            <p className="text-gray-600 mb-4">
              At Learnfree, we believe in accessible, innovative learning experiences that adapt to your schedule and learning style. Join us in embracing the future of education and unlock your potential with our immersive online courses.
            </p>
            <p className="text-gray-600 mb-6">
              Welcome to Learnfree, your gateway to boundless learning opportunities. We're dedicated to democratizing education, offering a diverse range of courses taught by industry experts. Our mission is to empower learners worldwide, fostering a community-driven platform where knowledge knows no limits.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <span className="text-orange-500 mr-2">→</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <a href="/about" className="bg-orange-500 text-white px-6 py-3  inline-block hover:bg-orange-600">
              Read More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};


export default About;