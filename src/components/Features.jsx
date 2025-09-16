export default function Features() {
  const features = [
    {
      title: "College Matching",
      description:
        "Find the perfect college based on your skills, interests, and career goals.",
      icon: "🎓",
      color: "blue",
    },
    {
      title: "Skill Assessment",
      description:
        "Take monthly tests to track your progress and identify areas for improvement.",
      icon: "📊",
      color: "purple",
    },
    {
      title: "Resource Library",
      description: "Access video lectures, eBooks, and study materials all in one place.",
      icon: "📚",
      color: "green",
    },
    {
      title: "Career Opportunities",
      description:
        "Find micro-internships and gigs to build your experience while studying.",
      icon: "💼",
      color: "orange",
    },
    {
      title: "Community Support",
      description:
        "Connect with peers and alumni for guidance and networking opportunities.",
      icon: "👥",
      color: "pink",
    },
    {
      title: "Personal Dashboard",
      description:
        "Track your progress, saved colleges, and test results in one place.",
      icon: "📈",
      color: "indigo",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
    pink: "bg-pink-100 text-pink-600",
    indigo: "bg-indigo-100 text-indigo-600",
  };

  return (
    <div className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Why Choose <span className="text-blue-600">Sarthi</span>?
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Our comprehensive platform provides everything you need for your educational journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
          >
            <div
              className={`w-16 h-16 rounded-xl ${colorClasses[feature.color]} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
            >
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
            <div className="mt-4">
              <a
                href="#"
                className="text-blue-600 font-medium text-sm inline-flex items-center group-hover:underline"
              >
                Learn more <i className="fas fa-arrow-right text-xs ml-1"></i>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
