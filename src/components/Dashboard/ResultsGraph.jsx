import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockResults = [
  { month: "Jan", score: 60 },
  { month: "Feb", score: 70 },
  { month: "Mar", score: 80 },
  { month: "Apr", score: 75 },
  { month: "May", score: 90 },
];

export default function ResultsGraph() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Performance Overview</h2>
        <div className="flex items-center">
          <span className="text-xs text-gray-500 mr-2">Last 6 months</span>
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={mockResults} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              border: "none",
            }}
            formatter={(value) => [`${value}%`, "Score"]}
          />
          <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} dot={{ r: 5, fill: "#2563eb", strokeWidth: 2, stroke: "white" }} activeDot={{ r: 7, fill: "#2563eb", strokeWidth: 2, stroke: "white" }} />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex justify-center mt-4">
        <div className="inline-flex items-center space-x-2 bg-blue-50 rounded-full px-4 py-1">
          <span className="text-blue-600 text-sm font-medium">
            <i className="fas fa-arrow-up text-xs mr-1"></i> 30% improvement
          </span>
        </div>
      </div>
    </div>
  );
}
