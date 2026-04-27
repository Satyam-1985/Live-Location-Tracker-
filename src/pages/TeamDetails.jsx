import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const TeamDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const teams = [
    {
      id: 1,
      name: "Team Alpha",
      status: "Active",
      floor: "Floor 2",
      task: "Patrolling",
      members: 5,
      lastUpdate: "2 mins ago",
    },
    {
      id: 2,
      name: "Team Bravo",
      status: "Moving",
      floor: "Floor 1",
      task: "Searching",
      members: 4,
      lastUpdate: "1 min ago",
    },
    {
      id: 3,
      name: "Team Charlie",
      status: "Alert",
      floor: "Basement",
      task: "Emergency",
      members: 6,
      lastUpdate: "Just now",
    },
  ];

  const team = teams.find((t) => t.id === Number(id));

  if (!team) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        Team not found
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white 
    bg-gradient-to-br from-black via-[#0a0a0f] to-[#12001f] p-6">

      {/* 🔙 BACK BUTTON */}
      <button
        onClick={() => navigate("/dashboard")}
        className="mb-6 px-4 py-2 rounded-lg 
        bg-white/10 hover:bg-white/20 transition"
      >
        ← Back
      </button>

      {/* 🔥 MAIN CONTAINER */}
      <div className="max-w-4xl mx-auto space-y-6">

        {/* 🔥 HEADER CARD */}
        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 overflow-hidden">

          {/* Glow */}
          <div className="absolute w-[300px] h-[300px] bg-purple-600 
          blur-[100px] opacity-20 -top-20 -left-20"></div>

          <h1 className="text-3xl font-bold text-purple-400 mb-2">
            {team.name}
          </h1>

          <p className="text-gray-400 text-sm">
            Last updated: {team.lastUpdate}
          </p>

          <div className="mt-4">
            <span
              className={`px-3 py-1 text-sm rounded-full
              ${
                team.status === "Active"
                  ? "bg-green-500/20 text-green-400"
                  : team.status === "Moving"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {team.status}
            </span>
          </div>
        </div>

        {/* 🔥 GRID INFO */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* INFO CARD */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <h3 className="text-lg mb-4 text-purple-300">Team Info</h3>

            <div className="space-y-3 text-sm text-gray-300">
              <p><span className="text-gray-500">Floor:</span> {team.floor}</p>
              <p><span className="text-gray-500">Task:</span> {team.task}</p>
              <p><span className="text-gray-500">Members:</span> {team.members}</p>
            </div>
          </div>

          {/* STATUS CARD */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <h3 className="text-lg mb-4 text-purple-300">Status Control</h3>

            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-green-600/80 rounded-lg hover:scale-105 transition">
                Active
              </button>
              <button className="flex-1 py-2 bg-yellow-500/80 rounded-lg hover:scale-105 transition">
                Moving
              </button>
              <button className="flex-1 py-2 bg-red-600/80 rounded-lg hover:scale-105 transition">
                Alert
              </button>
            </div>
          </div>

        </div>

        {/* 🔥 ACTIVITY TIMELINE */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-lg mb-4 text-purple-300">Activity Timeline</h3>

          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex gap-3">
              <span className="text-purple-400">•</span>
              Entered building
            </div>
            <div className="flex gap-3">
              <span className="text-purple-400">•</span>
              Moving to {team.floor}
            </div>
            <div className="flex gap-3">
              <span className="text-purple-400">•</span>
              Task assigned: {team.task}
            </div>
            <div className="flex gap-3">
              <span className="text-purple-400">•</span>
              Status changed to {team.status}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TeamDetails;