import { Link } from 'react-router-dom';

export default function Footer() {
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
          <p className="text-gray-400 mb-2">+91 (629) 424-5382</p>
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
