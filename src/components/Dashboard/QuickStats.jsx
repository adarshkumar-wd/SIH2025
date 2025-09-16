export default function QuickStats() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Stats</h2>
      <div className="space-y-4">
        <div className="flex items-center">
          <div className="bg-blue-100 p-2 rounded-lg mr-3">
            <i className="fas fa-check-circle text-blue-600"></i>
          </div>
          <div>
            <p className="text-sm text-gray-600">Tests Completed</p>
            <p className="font-semibold text-gray-800">12</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="bg-green-100 p-2 rounded-lg mr-3">
            <i className="fas fa-chart-line text-green-600"></i>
          </div>
          <div>
            <p className="text-sm text-gray-600">Average Score</p>
            <p className="font-semibold text-gray-800">82%</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="bg-purple-100 p-2 rounded-lg mr-3">
            <i className="fas fa-target text-purple-600"></i>
          </div>
          <div>
            <p className="text-sm text-gray-600">Goals Achieved</p>
            <p className="font-semibold text-gray-800">5/8</p>
          </div>
        </div>
      </div>
    </div>
  );
}
