const Banner2 = () => {
  return (
    <div className="py-12" style={{ backgroundImage: "url('/img/banner-3.jpg')", backgroundSize: 'cover' }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-1/2 h-96 relative">
            <img 
              src="/img/banner-2.png" 
              alt="Become an Instructor" 
              className="w-full h-full object-cover bg-white"
            />
          </div>
          
          <div className="lg:w-1/2 p-6">
            <h1 className="text-3xl font-bold text-orange-500 mb-4">Become an Instructor</h1>
            <p className="text-white mb-6">
              Instructors from around the world teach millions of learners on Udemy. We provide the tools and skills to teach what you love.
            </p>
            <a href="/instructor" className="bg-orange-500 text-white px-6 py-3 rounded inline-block hover:bg-orange-600">
              Start Teaching Today
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner2;