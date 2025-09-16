const mockTestResults = [
  { id: 1, subject: "Mathematics", score: 85, date: "2025-03-20", maxScore: 100 },
  { id: 2, subject: "Science", score: 78, date: "2025-04-15", maxScore: 100 },
  { id: 3, subject: "English Literature", score: 92, date: "2025-05-05", maxScore: 100 },
  { id: 4, subject: "Computer Science", score: 88, date: "2025-05-18", maxScore: 100 },
];

export default function TestResults() {
  const getScoreColor = (score) => {
    if (score >= 90) return "text-green-600";
    if (score >= 80) return "text-blue-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreIcon = (score) => {
    if (score >= 90) return "fas fa-trophy";
    if (score >= 80) return "fas fa-star";
    if (score >= 70) return "fas fa-check-circle";
    return "fas fa-exclamation-circle";
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Recent Test Results</h2>
        <button className="text-blue-600 text-sm font-medium hover:text-blue-800">
          View All <i className="fas fa-chevron-right text-xs"></i>
        </button>
      </div>
      {mockTestResults.length > 0 ? (
        <div className="space-y-4">
          {mockTestResults.map((result) => (
            <div key={result.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center">
                <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                  <i className={`${getScoreIcon(result.score)} ${getScoreColor(result.score)}`}></i>
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">{result.subject}</h3>
                  <p className="text-sm text-gray-500">{result.date}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-lg font-bold ${getScoreColor(result.score)}`}>
                  {result.score}
                  <span className="text-xs font-normal text-gray-500">/{result.maxScore}</span>
                </div>
                <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className={`h-2 rounded-full ${
                      result.score >= 90 ? "bg-green-500" : result.score >= 80 ? "bg-blue-500" : result.score >= 70 ? "bg-yellow-500" : "bg-red-500"
                    }`}
                    style={{ width: `${result.score}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="text-gray-300 text-4xl mb-3">
            <i className="fas fa-clipboard-list"></i>
          </div>
          <p className="text-gray-500">No test results available yet.</p>
          <p className="text-sm text-gray-400 mt-1">Complete your first test to see results here.</p>
        </div>
      )}
    </div>
  );
}
