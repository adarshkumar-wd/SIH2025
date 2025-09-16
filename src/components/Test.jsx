import { useState } from "react";

export default function MonthlyTest() {
  // Dummy Test Data
  const upcomingTest = {
    id: 1,
    title: "Monthly Assessment Test - June",
    subject: "Mathematics & Science",
    date: "June 20, 2025",
    time: "10:00 AM",
    duration: "90 mins",
    totalMarks: 100,
    attemptsAllowed: 1,
    instructions: [
      "Make sure you have a stable internet connection.",
      "Do not refresh or leave the page during the test.",
      "All questions are compulsory.",
      "Each correct answer gives +4 marks, wrong answer -1 mark.",
    ],
  };

  const [pastAttempts] = useState([
    { id: 1, title: "May 2025 Monthly Test", score: 82, date: "May 15, 2025" },
    { id: 2, title: "April 2025 Monthly Test", score: 76, date: "April 12, 2025" },
    { id: 3, title: "March 2025 Monthly Test", score: 88, date: "March 10, 2025" },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">Monthly Test</h1>
          <p className="text-gray-600 mt-2">
            Track your progress and test your knowledge every month 🚀
          </p>
        </div>

        {/* Upcoming Test Card */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Upcoming Test</h2>
            <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
              Scheduled
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Test Info */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{upcomingTest.title}</h3>
              <p className="text-sm text-gray-500">{upcomingTest.subject}</p>
              <p className="mt-2 text-gray-600">
                <i className="fas fa-calendar-alt text-blue-500 mr-2"></i>
                {upcomingTest.date} • {upcomingTest.time}
              </p>
              <div className="mt-3 space-y-2">
                <p className="text-sm text-gray-600">
                  <i className="fas fa-clock text-yellow-500 mr-2"></i>
                  Duration: <span className="font-medium">{upcomingTest.duration}</span>
                </p>
                <p className="text-sm text-gray-600">
                  <i className="fas fa-star text-green-500 mr-2"></i>
                  Total Marks: <span className="font-medium">{upcomingTest.totalMarks}</span>
                </p>
                <p className="text-sm text-gray-600">
                  <i className="fas fa-sync-alt text-purple-500 mr-2"></i>
                  Attempts Allowed:{" "}
                  <span className="font-medium">{upcomingTest.attemptsAllowed}</span>
                </p>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                <i className="fas fa-info-circle text-blue-500 mr-2"></i> Instructions
              </h4>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {upcomingTest.instructions.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Start Test Button */}
          <div className="mt-6 flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition">
              Start Test <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>

        {/* Past Attempts */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Past Attempts</h2>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-800 hover:cursor-pointer">
              View All <i className="fas fa-chevron-right text-xs"></i>
            </button>
          </div>

          {pastAttempts.length > 0 ? (
            <div className="space-y-4">
              {pastAttempts.map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">{attempt.title}</h3>
                    <p className="text-sm text-gray-500">{attempt.date}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-lg font-bold ${
                        attempt.score >= 85
                          ? "text-green-600"
                          : attempt.score >= 75
                          ? "text-blue-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {attempt.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-300 text-4xl mb-3">
                <i className="fas fa-clipboard-list"></i>
              </div>
              <p className="text-gray-500">No test history available yet.</p>
              <p className="text-sm text-gray-400 mt-1">
                Take your first test to see results here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
