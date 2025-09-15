import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function Navbar() {
  console.log('checking');

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold">EduGenome</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-200 transition">
          Home
        </Link>
        <Link to="/dashboard" className="hover:text-blue-200 transition">
          Dashboard
        </Link>
        <Link to="/test" className="hover:text-blue-200 transition">
          Monthly Test
        </Link>
        <Link to="/colleges" className="hover:text-blue-200 transition">
          Colleges
        </Link>
        <Link to="/resources" className="hover:text-blue-200 transition">
          Resources
        </Link>
        <Link to="/jobs" className="hover:text-blue-200 transition">
          Jobs
        </Link>
        <Link to="/community" className="hover:text-blue-200 transition">
          Community
        </Link>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Personalized Career & Education Advisor
        </h1>
        <p className="text-xl mb-8">
          Discover your perfect college match, access resources, and connect
          with a community that helps you succeed.
        </p>
        <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-blue-100 transition duration-300">
          Get Started
        </button>
      </div>
    </div>
  );
}

function Features() {
  const features = [
    {
      title: 'College Matching',
      description:
        'Find the perfect college based on your skills, interests, and career goals.',
      icon: '🎓',
    },
    {
      title: 'Skill Assessment',
      description:
        'Take monthly tests to track your progress and identify areas for improvement.',
      icon: '📊',
    },
    {
      title: 'Resource Library',
      description:
        'Access video lectures, eBooks, and study materials all in one place.',
      icon: '📚',
    },
    {
      title: 'Career Opportunities',
      description:
        'Find micro-internships and gigs to build your experience while studying.',
      icon: '💼',
    },
    {
      title: 'Community Support',
      description:
        'Connect with peers and alumni for guidance and networking opportunities.',
      icon: '👥',
    },
    {
      title: 'Personal Dashboard',
      description:
        'Track your progress, saved colleges, and test results in one place.',
      icon: '📈',
    },
  ];

  return (
    <div className="py-16 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Why Choose EduGenome?
        </h2>
        <p className="text-gray-600">
          Our comprehensive platform provides everything you need for your
          educational journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote:
        'EduGenome helped me find the perfect college that matched my interests and career goals.',
      author: 'Sarah M.',
      role: 'Computer Science Student',
    },
    {
      quote:
        'The monthly tests and personalized feedback significantly improved my learning curve.',
      author: 'James K.',
      role: 'Engineering Student',
    },
    {
      quote:
        'The community support and alumni network provided invaluable guidance throughout my journey.',
      author: 'Priya T.',
      role: 'Business Administration',
    },
  ];

  return (
    <div className="py-16 px-6 bg-blue-50">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          What Our Users Say
        </h2>
        <p className="text-gray-600">
          Hear from students who have transformed their educational journey with
          EduGenome
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
            <p className="font-semibold">{testimonial.author}</p>
            <p className="text-gray-500 text-sm">{testimonial.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CTA() {
  return (
    <div className="py-16 px-6 bg-gradient-to-r from-purple-600 to-blue-500 text-white text-center">
      <h2 className="text-3xl font-bold mb-6">
        Ready to Transform Your Educational Journey?
      </h2>
      <p className="text-xl mb-8 max-w-2xl mx-auto">
        Join thousands of students who have found their perfect college and
        career path with EduGenome
      </p>
      <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-blue-100 transition duration-300 mr-4">
        Sign Up Now
      </button>
      <button className="border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-blue-600 transition duration-300">
        Learn More
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">EduGenome</h3>
          <p className="text-gray-400">
            Your personalized Career & Education Advisor helping students find
            their perfect path.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="text-gray-400 hover:text-white transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard"
                className="text-gray-400 hover:text-white transition"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/colleges"
                className="text-gray-400 hover:text-white transition"
              >
                Colleges
              </Link>
            </li>
            <li>
              <Link
                to="/resources"
                className="text-gray-400 hover:text-white transition"
              >
                Resources
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Resources</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p className="text-gray-400 mb-2">contact@edugenome.com</p>
          <p className="text-gray-400 mb-2">+1 (555) 123-4567</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="text-gray-400 hover:text-white transition">
              FB
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              TW
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              IG
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              LI
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
        <p>© {new Date().getFullYear()} EduGenome. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div>
      <HeroSection />
      <Features />
      <Testimonials />
      <CTA />
    </div>
  );
}

function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 bg-white shadow rounded">Saved Colleges</div>
      <div className="p-4 bg-white shadow rounded">Results / Graphs</div>
      <div className="p-4 bg-white shadow rounded">Test Results</div>
    </div>
  );
}

function Test() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Monthly Test</h2>
      <button className="px-4 py-2 bg-green-600 text-white rounded">
        Start Quiz
      </button>
    </div>
  );
}

function Colleges() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Search Colleges</h2>
      <input
        className="border p-2 w-full mb-4"
        placeholder="Search by location or name..."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white shadow rounded">College Card 1</div>
        <div className="p-4 bg-white shadow rounded">College Card 2</div>
      </div>
    </div>
  );
}

function Resources() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 bg-white shadow rounded">Video Lectures</div>
      <div className="p-4 bg-white shadow rounded">E-Books</div>
    </div>
  );
}

function Jobs() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Job Section</h2>
      <div className="p-4 bg-white shadow rounded">
        Internship / Freelance Listings
      </div>
    </div>
  );
}

function Community() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Community & Chat</h2>
      <div className="p-4 bg-white shadow rounded">
        Discord/Forum Integration Placeholder
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/test" element={<Test />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/community" element={<Community />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
