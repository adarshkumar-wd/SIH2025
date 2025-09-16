import { useState } from "react";

export default function Jobs() {
  // Dummy Jobs Data
  const jobsData = [
    {
      id: 1,
      role: "Frontend Developer Intern",
      company: "TechNova Solutions",
      location: "Bangalore, India",
      type: "Internship",
      stipend: "₹15,000 / month",
      posted: "2 days ago",
      logo: "https://img.icons8.com/color/96/react-native.png",
      skills: ["React", "JavaScript", "HTML/CSS"],
      duration: "3 months",
      applicants: "24 applied",
      urgent: true
    },
    {
      id: 2,
      role: "Backend Developer",
      company: "InnoSoft Pvt Ltd",
      location: "Hyderabad, India",
      type: "Full-time",
      stipend: "₹6-8 LPA",
      posted: "1 week ago",
      logo: "https://img.icons8.com/color/96/nodejs.png",
      skills: ["Node.js", "MongoDB", "Express"],
      applicants: "32 applied",
      featured: true
    },
    {
      id: 3,
      role: "Data Analyst Intern",
      company: "DataSphere Analytics",
      location: "Remote",
      type: "Internship",
      stipend: "₹10,000 / month",
      posted: "3 days ago",
      logo: "https://img.icons8.com/color/96/python.png",
      skills: ["Python", "SQL", "Excel"],
      duration: "6 months",
      applicants: "18 applied"
    },
    {
      id: 4,
      role: "UI/UX Designer",
      company: "PixelCraft Studios",
      location: "Pune, India",
      type: "Full-time",
      stipend: "₹5-7 LPA",
      posted: "5 days ago",
      logo: "https://img.icons8.com/color/96/figma.png",
      skills: ["Figma", "Adobe XD", "Wireframing"],
      applicants: "28 applied"
    },
    {
      id: 5,
      role: "Content Writer",
      company: "EduContent Creators",
      location: "Remote",
      type: "Freelance",
      stipend: "₹8,000 / month",
      posted: "1 day ago",
      logo: "https://img.icons8.com/color/96/wordpress.png",
      skills: ["Content Writing", "SEO", "Research"],
      applicants: "12 applied",
      urgent: true
    },
    {
      id: 6,
      role: "Marketing Intern",
      company: "GrowthGurus",
      location: "Delhi, India",
      type: "Internship",
      stipend: "₹12,000 / month",
      posted: "4 days ago",
      logo: "https://img.icons8.com/color/96/google-analytics.png",
      skills: ["Digital Marketing", "Social Media", "Analytics"],
      duration: "4 months",
      applicants: "21 applied",
      featured: true
    }
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [savedJobs, setSavedJobs] = useState([]);

  // Filtered Jobs
  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === "All" || job.type === selectedType;

    return matchesSearch && matchesType;
  });

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Find Your Dream Job</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore <span className="font-semibold text-blue-600">internships</span>,{" "}
            <span className="font-semibold text-green-600">full-time</span> opportunities, and{" "}
            <span className="font-semibold text-purple-600">freelance gigs</span> tailored for students and freshers
          </p>
        </div>

        {/* Stats Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3">
              <div className="text-2xl font-bold text-blue-600">{jobsData.length}+</div>
              <div className="text-sm text-gray-600">Active Jobs</div>
            </div>
            <div className="text-center p-3">
              <div className="text-2xl font-bold text-green-600">12</div>
              <div className="text-sm text-gray-600">Internships</div>
            </div>
            <div className="text-center p-3">
              <div className="text-2xl font-bold text-purple-600">8</div>
              <div className="text-sm text-gray-600">Remote Jobs</div>
            </div>
            <div className="text-center p-3">
              <div className="text-2xl font-bold text-orange-600">24</div>
              <div className="text-sm text-gray-600">Companies</div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Search by role, company, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Type Filter */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-briefcase text-gray-400"></i>
              </div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
              >
                <option value="All">All Types</option>
                <option value="Internship">Internship</option>
                <option value="Full-time">Full-time</option>
                <option value="Freelance">Freelance</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>

            {/* Sort */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-sort text-gray-400"></i>
              </div>
              <select className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none">
                <option>Sort by Relevance</option>
                <option>Recently Posted</option>
                <option>Stipend/Salary (High to Low)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredJobs.length}</span> of <span className="font-semibold">{jobsData.length}</span> jobs
          </p>
          <div className="text-sm text-gray-500">
            <i className="fas fa-info-circle mr-1 text-blue-500"></i>
            {savedJobs.length} saved jobs
          </div>
        </div>

        {/* Job Listings */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="p-6">
                  {/* Job Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start">
                      <div className="w-14 h-14 flex items-center justify-center bg-gray-50 rounded-xl mr-4 flex-shrink-0 border border-gray-100">
                        <img src={job.logo} alt={job.company} className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{job.role}</h3>
                        <p className="text-sm text-gray-600">{job.company}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-2 rounded-full ${savedJobs.includes(job.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                    >
                      <i className={`fas ${savedJobs.includes(job.id) ? 'fa-bookmark' : 'fa-bookmark'} text-lg`}></i>
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      job.type === 'Internship' ? 'bg-blue-100 text-blue-700' :
                      job.type === 'Full-time' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {job.type}
                    </span>
                    {job.urgent && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        <i className="fas fa-bolt mr-1"></i> Urgent
                      </span>
                    )}
                    {job.featured && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                        <i className="fas fa-star mr-1"></i> Featured
                      </span>
                    )}
                  </div>

                  {/* Job Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-map-marker-alt text-blue-500 mr-2 w-5"></i>
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-rupee-sign text-green-500 mr-2 w-5"></i>
                      {job.stipend}
                    </div>
                    {job.duration && (
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="fas fa-clock text-purple-500 mr-2 w-5"></i>
                        {job.duration}
                      </div>
                    )}
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-users text-orange-500 mr-2 w-5"></i>
                      {job.applicants}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-5">
                    <div className="text-xs text-gray-500 mb-2">Required Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">
                      <i className="far fa-clock mr-1"></i> {job.posted}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition flex items-center">
                      Apply Now <i className="fas fa-arrow-right text-xs ml-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <div className="text-gray-300 text-5xl mb-4">
              <i className="fas fa-search"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No jobs found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedType('All');
              }}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center mx-auto"
            >
              <i className="fas fa-redo mr-2"></i> Clear all filters
            </button>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-center text-white">
          <h3 className="text-xl font-bold mb-2">Get Job Alerts Directly</h3>
          <p className="mb-4 max-w-md mx-auto">Subscribe to our newsletter and never miss out on new opportunities</p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-4 py-2 rounded-lg text-gray-800 focus:outline-none"
            />
            <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}