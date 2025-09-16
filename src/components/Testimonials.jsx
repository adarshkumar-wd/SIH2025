export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "EduGenome helped me find the perfect college that matched my interests and career goals. The AI recommendations were spot on!",
      author: "Sarah M.",
      role: "Computer Science Student",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
      rating: 5,
    },
    {
      quote:
        "The monthly tests and personalized feedback significantly improved my learning curve. I went from average to top performer in my class.",
      author: "James K.",
      role: "Engineering Student",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      rating: 5,
    },
    {
      quote:
        "The community support and alumni network provided invaluable guidance throughout my journey. I landed my dream internship through EduGenome!",
      author: "Priya T.",
      role: "Business Administration",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80",
      rating: 5,
    },
  ];

  return (
    <div className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          What Our <span className="text-blue-600">Students</span> Say
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Hear from students who have transformed their educational journey with EduGenome
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition"
          >
            <div className="flex text-yellow-400 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <i key={i} className="fas fa-star"></i>
              ))}
            </div>
            <p className="text-gray-600 italic mb-6 relative">
              <i className="fas fa-quote-left text-blue-100 text-3xl absolute -left-2 -top-4"></i>
              {testimonial.quote}
            </p>
            <div className="flex items-center">
              <img
                src={testimonial.image}
                alt={testimonial.author}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <p className="font-semibold text-gray-800">{testimonial.author}</p>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <div className="inline-flex items-center space-x-2 bg-white rounded-full shadow-sm px-6 py-3">
          <div className="flex -space-x-2">
            {testimonials.map((testimonial, index) => (
              <img
                key={index}
                src={testimonial.image}
                alt={testimonial.author}
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            ))}
          </div>
          <p className="text-sm text-gray-600">
            Join <span className="font-semibold text-blue-600">5,000+</span>{" "}
            students who have found their path with us
          </p>
        </div>
      </div>
    </div>
  );
}
