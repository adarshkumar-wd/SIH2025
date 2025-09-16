export default function NoResults({ resetFilters }) {
  return (
    <div className="text-center py-12 bg-white rounded-xl shadow-md">
      <i className="fas fa-search text-4xl text-gray-300 mb-4"></i>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">No colleges found</h3>
      <p className="text-gray-500">Try adjusting your search or filters</p>
      <button 
        onClick={resetFilters}
        className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
      >
        Clear all filters
      </button>
    </div>
  );
}
