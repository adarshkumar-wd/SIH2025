export default function CTA() {
  return (
    <div className="relative py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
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

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Transform Your{" "}
          <span className="text-blue-200">Educational Journey</span>?
        </h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
          Join thousands of students who have found their perfect college and
          career path with EduGenome
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
            <i className="fas fa-user-plus mr-2"></i> Sign Up Now
          </button>
          <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center">
            <i className="fas fa-calendar-alt mr-2"></i> Schedule a Demo
          </button>
        </div>

        <div className="bg-opacity-10 backdrop-blur-sm rounded-xl p-4 inline-flex items-center space-x-4">
          <div className="flex items-center">
            <i className="fas fa-shield-alt text-blue-200 mr-2"></i>
            <span className="text-sm">Secure & Private</span>
          </div>
          <div className="h-4 w-px bg-white bg-opacity-30 "></div>
          <div className="flex items-center">
            <i className="fas fa-clock text-blue-200 mr-2"></i>
            <span className="text-sm font-bold">Set up in minutes</span>
          </div>
          <div className="h-4 w-px bg-white bg-opacity-30"></div>
          <div className="flex items-center">
            <i className="fas fa-headset text-blue-200 mr-2"></i>
            <span className="text-sm">24/7 Support</span>
          </div>
        </div>
      </div>
    </div>
  );
}
