const Banner1 = () => {
  return (
    <div className="py-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h1 className="text-3xl font-bold text-orange-500 mb-4">Explore Free Courses</h1>
            <p className="text-gray-600 mb-6">
              Start your online learning journey at Great Learning Academy for free with our short-term basic courses across various in-demand domains.
            </p>
            <a href="/signup" className="bg-orange-500 text-white px-6 py-3 rounded inline-block hover:bg-orange-600">
              Start For Free
            </a>
          </div>
          
          <div className="lg:w-1/2 h-96 relative order-1 lg:order-2">
            <img 
              src="/img/banner-1.jpg" 
              alt="Free Courses" 
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner1;