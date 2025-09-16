export default function CollegeCard({ college }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={college.image} 
          alt={college.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {college.location.split(', ')[1]}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{college.name}</h3>
        <p className="text-gray-600 mb-4 flex items-center">
          <i className="fas fa-map-marker-alt text-blue-500 mr-2"></i>
          {college.location}
        </p>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-1">Courses Offered</h4>
          <div className="flex flex-wrap gap-2">
            {college.courses.slice(0, 3).map((course, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded">
                {course}
              </span>
            ))}
            {college.courses.length > 3 && (
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded">
                +{college.courses.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-1">Cutoff</h4>
          <p className="text-sm text-gray-600">{college.cutoff}</p>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-1">Alumni Review</h4>
          <p className="text-sm text-gray-600 italic">"{college.alumniReviews}"</p>
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          <span className="text-blue-600 text-sm font-semibold">
            {college.admissionDate}
          </span>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
