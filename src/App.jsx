import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Colleges from './components/colleges/Colleges.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import Test from './components/Test.jsx';
import Resources from './components/Resources.jsx';
import Jobs from './components/Jobs.jsx';
import Community from './components/Community.jsx';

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
