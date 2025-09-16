export default function SavedColleges({ savedColleges }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Saved Colleges</h2>
        <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">
          {savedColleges.length} saved
        </span>
      </div>
      {savedColleges.length > 0 ? (
        <div className="space-y-4">
          {savedColleges.map((college) => (
            <div
              key={college.id}
              className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{college.name}</h3>
                  <p className="text-sm text-gray-600 mt-1 flex items-center">
                    <i className="fas fa-map-marker-alt text-blue-500 mr-2 text-xs"></i>
                    {college.location}
                  </p>
                </div>
                <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full ml-2">
                  {college.courses[0]}
                </span>
              </div>
              <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  <i className="fas fa-eye mr-1"></i> View Details
                </button>
                <button className="text-red-500 hover:text-red-700 text-sm">
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="text-gray-300 text-4xl mb-3">
            <i className="fas fa-bookmark"></i>
          </div>
          <p className="text-gray-500">No colleges saved yet.</p>
          <p className="text-sm text-gray-400 mt-1">Start exploring and save your favorites!</p>
        </div>
      )}
    </div>
  );
}
