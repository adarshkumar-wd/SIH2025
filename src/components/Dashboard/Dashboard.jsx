import SavedColleges from "./SavedColleges";
import ResultsGraph from "./ResultsGraph";
import TestResults from "./TestResults";
import QuickStats from "./QuickStats";
import UpcomingTests from "./UpcomingTests";

const mockSavedColleges = [
  { id: 1, name: "Government College of Engineering", location: "Durgapur, WB", courses: ["CSE", "ECE"] },
  { id: 2, name: "ABC Government Science College", location: "Kolkata, WB", courses: ["BSc Physics"] },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Student Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your academic overview.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <SavedColleges savedColleges={mockSavedColleges} />
            <QuickStats />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <ResultsGraph />
            <TestResults />
            <UpcomingTests />
          </div>
        </div>
      </div>
    </div>
  );
}
