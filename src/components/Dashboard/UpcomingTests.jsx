export default function UpcomingTests() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Upcoming Tests</h2>
        <button className="text-blue-600 text-sm font-medium hover:text-blue-800">
          View All <i className="fas fa-chevron-right text-xs"></i>
        </button>
      </div>
      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-center">
          <div className="bg-blue-600 text-white p-2 rounded-lg mr-4">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <div>
            <h3 className="font-medium text-gray-800">Monthly Assessment Test</h3>
            <p className="text-sm text-gray-600">June 15, 2025 • 10:00 AM</p>
          </div>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
          Prepare Now
        </button>
      </div>
    </div>
  );
}
