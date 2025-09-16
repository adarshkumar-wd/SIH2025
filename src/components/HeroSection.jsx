export default function HeroSection() {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-24 px-6 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute top-0 left-0 w-full h-full bg-repeat"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%222%22 fill=%22white%22 /></svg>')",
          }}
        ></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <div className="inline-flex items-center bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
          <span className="text-sm font-semibold ">
            Trusted by 10,000+ students nationwide
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Your Personalized{' '}
          <span className="text-blue-200">Career & Education</span> Advisor
        </h1>

        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
          Discover your perfect college match, access premium resources, and
          connect with a community that helps you succeed.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
            <i className="fas fa-rocket mr-2"></i> Get Started Free
          </button>
          <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center">
            <i className="fas fa-play-circle mr-2"></i> Watch Demo
          </button>
        </div>

        <div className="flex items-center justify-center space-x-2 text-sm opacity-80">
          <i className="fas fa-check-circle text-green-300"></i>
          <span>No credit card required</span>
          <span className="mx-2">•</span>
          <i className="fas fa-check-circle text-green-300"></i>
          <span>Free forever plan</span>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          className="w-full h-16 md:h-24 text-gray-50"
        >
          <path
            fill="currentColor"
            d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32V120H0Z"
          ></path>
        </svg>
      </div>
    </div>
  );
}
