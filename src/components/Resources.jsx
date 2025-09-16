export default function Resources() {
  // Dummy Data (replace later with backend API)
  const videoLectures = [
    {
      id: 1,
      title: "Introduction to Data Structures",
      subject: "Computer Science",
      duration: "45 mins",
      thumbnail: "https://img.youtube.com/vi/8hly31xKli0/0.jpg",
      link: "#",
      views: "12.5K",
      instructor: "Prof. Rajesh Kumar",
      rating: 4.8
    },
    {
      id: 2,
      title: "Fundamentals of Physics: Mechanics",
      subject: "Physics",
      duration: "60 mins",
      thumbnail: "https://img.youtube.com/vi/4a0FbQdH3dY/0.jpg",
      link: "#",
      views: "8.7K",
      instructor: "Dr. Priya Sharma",
      rating: 4.7
    },
    {
      id: 3,
      title: "English Literature Basics: Poetry Analysis",
      subject: "English",
      duration: "40 mins",
      thumbnail: "https://img.youtube.com/vi/1l3Xl5t5lmY/0.jpg",
      link: "#",
      views: "5.2K",
      instructor: "Dr. Anil Mehta",
      rating: 4.9
    },
    {
      id: 4,
      title: "Organic Chemistry Fundamentals",
      subject: "Chemistry",
      duration: "55 mins",
      thumbnail: "https://img.youtube.com/vi/RzNE5bbQl0w/0.jpg",
      link: "#",
      views: "9.3K",
      instructor: "Prof. Sanjay Patel",
      rating: 4.6
    },
    {
      id: 5,
      title: "Calculus for Beginners",
      subject: "Mathematics",
      duration: "50 mins",
      thumbnail: "https://img.youtube.com/vi/7K1sB05pE0A/0.jpg",
      link: "#",
      views: "15.2K",
      instructor: "Dr. Neha Gupta",
      rating: 4.8
    },
    {
      id: 6,
      title: "Modern Indian History: 1857-1947",
      subject: "History",
      duration: "65 mins",
      thumbnail: "https://img.youtube.com/vi/6WjAAEfN3hQ/0.jpg",
      link: "#",
      views: "7.8K",
      instructor: "Prof. Vikram Singh",
      rating: 4.5
    }
  ];

  const ebooks = [
    {
      id: 1,
      title: "C Programming Handbook: From Basics to Advanced",
      subject: "Computer Science",
      pages: 250,
      cover: "https://covers.openlibrary.org/b/id/8235116-L.jpg",
      download: "#",
      format: "PDF",
      size: "12.5 MB",
      level: "Intermediate"
    },
    {
      id: 2,
      title: "Physics for Competitive Exams",
      subject: "Physics",
      pages: 320,
      cover: "https://covers.openlibrary.org/b/id/9870951-L.jpg",
      download: "#",
      format: "PDF",
      size: "18.2 MB",
      level: "Advanced"
    },
    {
      id: 3,
      title: "History of India: Ancient to Modern",
      subject: "History",
      pages: 200,
      cover: "https://covers.openlibrary.org/b/id/5541065-L.jpg",
      download: "#",
      format: "EPUB",
      size: "8.7 MB",
      level: "Beginner"
    },
    {
      id: 4,
      title: "Mathematics for Engineering Entrance",
      subject: "Mathematics",
      pages: 450,
      cover: "https://covers.openlibrary.org/b/id/12407508-L.jpg",
      download: "#",
      format: "PDF",
      size: "25.3 MB",
      level: "Advanced"
    },
    {
      id: 5,
      title: "English Grammar Mastery",
      subject: "English",
      pages: 180,
      cover: "https://covers.openlibrary.org/b/id/11080170-L.jpg",
      download: "#",
      format: "PDF",
      size: "9.8 MB",
      level: "Beginner"
    },
    {
      id: 6,
      title: "Chemistry Concepts Explained",
      subject: "Chemistry",
      pages: 280,
      cover: "https://covers.openlibrary.org/b/id/10578520-L.jpg",
      download: "#",
      format: "PDF",
      size: "15.6 MB",
      level: "Intermediate"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Learning Resources</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Access curated <span className="font-semibold text-blue-600">video lectures</span> and{" "}
            <span className="font-semibold text-green-600">e-books</span> from top educators to boost your learning journey.
          </p>
        </div>

        {/* Video Lectures Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              <i className="fas fa-video mr-3 text-blue-600 bg-blue-100 p-2 rounded-lg"></i> 
              Video Lectures
            </h2>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-800 flex items-center">
              View All <i className="fas fa-chevron-right text-xs ml-1"></i>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoLectures.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-44 object-cover" />
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    {video.subject}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2">{video.title}</h3>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <i className="fas fa-user-graduate mr-1 text-blue-500"></i>
                    <span>{video.instructor}</span>
                  </div>
                  
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center">
                      <div className="flex text-yellow-400 mr-1">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`fas fa-star ${i < Math.floor(video.rating) ? 'text-yellow-400' : 'text-gray-300'} text-xs`}
                          ></i>
                        ))}
                      </div>
                      <span className="text-xs text-gray-600 ml-1">{video.rating}</span>
                    </div>
                    
                    <div className="flex items-center text-xs text-gray-500">
                      <i className="fas fa-eye mr-1"></i>
                      {video.views}
                    </div>
                  </div>
                  
                  <button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center"
                    onClick={() => window.open(video.link, "_blank")}
                  >
                    <i className="fas fa-play mr-2"></i> Watch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* E-Books Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              <i className="fas fa-book mr-3 text-green-600 bg-green-100 p-2 rounded-lg"></i> 
              E-Books Library
            </h2>
            <button className="text-green-600 text-sm font-medium hover:text-green-800 flex items-center">
              View All <i className="fas fa-chevron-right text-xs ml-1"></i>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ebooks.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <img src={book.cover} alt={book.title} className="w-full h-52 object-cover" />
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                    {book.subject}
                  </div>
                  <div className="absolute top-2 right-2 bg-white text-gray-700 text-xs px-2 py-1 rounded shadow">
                    {book.format}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2">{book.title}</h3>
                  
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <i className="fas fa-file-alt mr-1 text-green-500"></i>
                      <span>{book.pages} pages</span>
                    </div>
                    
                    <div className="flex items-center">
                      <i className="fas fa-database mr-1 text-green-500"></i>
                      <span>{book.size}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      book.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                      book.level === 'Intermediate' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {book.level}
                    </span>
                  </div>
                  
                  <button
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center"
                    onClick={() => window.open(book.download, "_blank")}
                  >
                    <i className="fas fa-download mr-2"></i> Download E-Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Resources Section */}
        <section className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Need More Resources?</h2>
            <p className="text-gray-600 mb-5">
              Join our premium membership to access exclusive study materials, live classes, and personalized guidance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition">
                <i className="fas fa-crown mr-2"></i> Upgrade to Premium
              </button>
              <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium transition">
                <i className="fas fa-question-circle mr-2"></i> Contact Support
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}