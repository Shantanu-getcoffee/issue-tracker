import React from "react";
import { useAuth } from "../context/AuthContext";
const Dashboard = () => {
  const {user} = useAuth();

    if (!user || !user.username) {
        return <div className="p-8">Loading user info...</div>;
    }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-4 text-indigo-600">
          Welcome, {user.username || "User"} 👋
        </h1>
        <p className="text-gray-700 mb-6">Here’s a quick overview of your project activity:</p>

        {/* Dummy project data */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-indigo-100 p-4 rounded-xl shadow">
            <h2 className="text-lg font-semibold text-indigo-800">Issues Assigned</h2>
            <p className="text-2xl font-bold">5</p>
          </div>
          <div className="bg-green-100 p-4 rounded-xl shadow">
            <h2 className="text-lg font-semibold text-green-800">Completed</h2>
            <p className="text-2xl font-bold">2</p>
          </div>
          <div className="bg-yellow-100 p-4 rounded-xl shadow">
            <h2 className="text-lg font-semibold text-yellow-800">Pending</h2>
            <p className="text-2xl font-bold">3</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
