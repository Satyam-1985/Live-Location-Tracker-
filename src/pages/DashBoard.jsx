import React, { useState } from "react";
import { Users, Shield, LogOut, Bell } from "lucide-react";
import LiveMap from "../components/Dashboard/LiveMap";
import { useNavigate } from "react-router-dom";
import ThreeDView from "../components/ThreeDView";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState("All");
  const [activeTab, setActiveTab] = useState("teams");
  const [search, setSearch] = useState("");
  const [showPanel, setShowPanel] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [activityLog, setActivityLog] = useState([]);
  const [show3D, setShow3D] = useState(false);

  const navigate = useNavigate();

  const [teams, setTeams] = useState([
    {
      id: 1,
      name: "Team Alpha",
      status: "Active",
      floor: "Floor 2",
      task: "Patrolling",
      position: [23.0225, 72.5714],
    },
    {
      id: 2,
      name: "Team Bravo",
      status: "Moving",
      floor: "Floor 1",
      task: "Searching",
      position: [23.0275, 72.5725],
    },
    {
      id: 3,
      name: "Team Charlie",
      status: "Alert",
      floor: "Basement",
      task: "Standby",
      position: [23.02, 72.57],
    },
  ]);

  const floors = ["All", "Basement", "Floor 1", "Floor 2"];

  const filteredTeams = teams.filter((t) => {
    const matchFloor =
      selectedFloor === "All" || t.floor === selectedFloor;

    const matchSearch = t.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchFloor && matchSearch;
  });

  //  STATUS UPDATE 
  const updateStatus = (status) => {
    if (!selectedTeam) return;

    const updatedTeams = teams.map((t) =>
      t.id === selectedTeam.id ? { ...t, status } : t
    );

    setTeams(updatedTeams);

    const updated = updatedTeams.find(
      (t) => t.id === selectedTeam.id
    );
    setSelectedTeam(updated);

    // Notification
    const newNotification = {
      id: Date.now(),
      message: `${selectedTeam.name} → ${status}`,
    };
    setNotifications((prev) => [newNotification, ...prev]);

    // Activity Log
    const newLog = {
      id: Date.now(),
      team: selectedTeam.name,
      action: `Changed to ${status}`,
      time: new Date().toLocaleTimeString(),
    };

    setActivityLog((prev) => [newLog, ...prev]);
  };



  return (

    <div className="min-h-screen flex text-white bg-gradient-to-br from-black via-[#0a0a0f] to-[#12001f]">

      {/*------------------ SIDEBAR------------------------------ */}
      <div className="w-64 hidden md:flex flex-col justify-between p-6 bg-white/5 border-r border-white/10">
        <div>
          <h1 className="text-xl font-bold text-purple-400 mb-10">
            📍 LiveTracker
          </h1>

          <nav className="space-y-3">

            {/* MAIN NAV */}
            {[
              { name: "Teams", key: "teams", icon: Users },
              { name: "Operations", key: "operations", icon: Shield },
            ].map((item) => (
              <div
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${activeTab === item.key
                    ? "bg-purple-600"
                    : "hover:bg-white/10 text-gray-300"
                  }`}
              >
                <item.icon size={18} />
                {item.name}
              </div>
            ))}

            {/* 🔥 3D SECTION */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-2 px-2">3D VIEW</p>

              <div className="space-y-2">

                <div
                  onClick={() => navigate("/3d/alpha")}
                  className="p-2 rounded-lg bg-white/5 hover:bg-purple-600/30 cursor-pointer text-sm hover:shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                >
                  🏢 Alpha Building
                </div>

                <div
                  onClick={() => navigate("/3d/bravo")}
                  className="p-2 rounded-lg bg-white/5 hover:bg-purple-600/30 cursor-pointer text-sm hover:shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                >
                  🏢 Bravo Building
                </div>

                <div
                  onClick={() => navigate("/3d/charlie")}
                  className="p-2 rounded-lg bg-white/5 hover:bg-purple-600/30 cursor-pointer text-sm hover:shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                >
                  🏢 Charlie Building
                </div>

              </div>
            </div>

          </nav>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/login");
          }}
          className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 text-red-400"
        > <LogOut size={14} />
          Logout
        </button>
      </div>

      {/* -------------MAIN -----------------------*/}
      <div className="flex-1 flex flex-col">

        {/* -------------TOP BAR----------------- */}
        <div className="h-16 px-6 flex items-center justify-between 
        border-b border-white/10 backdrop-blur-xl bg-white/5">

          {/* ----------------------------- LEFT SIDE ------------------------*/}
          <div>
            <h2 className="text-lg font-semibold text-white">
              Welcome back, <span className="text-purple-400">Satyam</span>
            </h2>

            <p className="text-xs text-gray-400 tracking-wide">
              Command Center • LiveTracker System
            </p>
          </div>

          {/* -------------- RIGHT SIDE------------- */}
          <div className="flex items-center gap-4">

            {/* ---------------------- NOTIFICATION------------------------------*/}
            <div className="relative">
              <button
                onClick={() => setShowPanel(!showPanel)}
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"
              >
                <Bell size={18} />
              </button>


              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 text-xs px-1.5 bg-red-600 rounded-full">
                  {notifications.length}
                </span>
              )}

              {/* 🔥 PANEL */}
              {showPanel && (
                <div className="absolute right-0 mt-2 w-72 
        bg-[#0a0a0f]/90 backdrop-blur-xl border border-white/10 
        rounded-xl p-3 z-50 shadow-xl">


                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm text-gray-300">
                      Notifications
                    </h4>

                    {notifications.length > 0 && (
                      <button
                        onClick={() => setNotifications([])}
                        className="text-xs text-red-400 hover:underline"
                      >
                        Clear All
                      </button>
                    )}
                  </div>


                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-gray-400">
                        No notifications
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className="text-sm bg-white/5 p-2 rounded-lg border border-white/10 hover:bg-white/10 transition"
                        >
                          {n.message}
                        </div>
                      ))
                    )}
                  </div>

                </div>
              )}
            </div>

            <div className="flex items-center gap-3 px-3 py-1 rounded-full 
    bg-white/5 border border-white/10 backdrop-blur-xl">


              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center
      shadow-[0_0_10px_rgba(168,85,247,0.7)]">
                S
              </div>


              <p className="text-sm text-gray-300">
                Satyam
              </p>
            </div>

          </div>
        </div>

        {/* ---------------------------FLOOR FILTER------------------------------------- */}
        <div className="flex gap-3 px-6 pt-4">
          {floors.map((floor) => (
            <button
              key={floor}
              onClick={() => setSelectedFloor(floor)}
              className={`px-4 py-2 rounded-full ${selectedFloor === floor
                ? "bg-purple-600"
                : "bg-white/10"
                }`}
            >
              {floor}
            </button>
          ))}
        </div>


        <div className="flex flex-1">

          {/* MAP */}
          <div className="flex-1 p-6 relative">

            {/* --------------- MAP ------------------------------------*/}
            <LiveMap
              soldiers={filteredTeams}
              selectedTeam={selectedTeam}
            />

            {/*------------------ LEGEND---------------------------------------- */}
            <div className="absolute bottom-10 left-10 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl p-4 space-y-2 shadow-lg">

              <h4 className="text-sm text-gray-300 mb-2">Legend</h4>

              <div className="flex items-center gap-2 text-sm">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></span>
                Active
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_10px_#facc15]"></span>
                Moving
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]"></span>
                Alert
              </div>

            </div>

          </div>

          {/* ------------------------RIGHT PANEL -----------------------------*/}
          <div className="w-80 p-6 border-l border-white/10 hidden lg:block">

            {/*--------------------------- TEAMS TAB----------------------------- */}
            {activeTab === "teams" && (
              <>
                <h3 className="text-lg mb-4">Teams</h3>

                <input
                  type="text"
                  placeholder="Search team..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full mb-4 px-4 py-2 rounded-lg bg-white/10"
                />

                {filteredTeams.map((team) => (
                  <div
                    key={team.id}
                    onClick={() => setSelectedTeam(team)}
                    className={`p-4 mb-3 rounded-lg cursor-pointer ${selectedTeam?.id === team.id
                      ? "bg-purple-600/20"
                      : "bg-white/10"
                      }`}
                  >
                    <p>{team.name}</p>
                    <p className="text-sm">{team.status}</p>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/team/${team.id}`);
                      }}
                      className="mt-2 w-full bg-purple-600 py-1 rounded"
                    >
                      View Details →
                    </button>
                  </div>
                ))}
              </>
            )}

            {/* -------------------------OPERATIONS TAB------------------------- */}
            {activeTab === "operations" && (
              <>
                <h3 className="text-lg mb-4">Operations</h3>

                {!selectedTeam ? (
                  <p className="text-gray-400 text-sm">
                    Select a team first
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-white/10 rounded-lg">
                      <p>{selectedTeam.name}</p>
                      <p className="text-sm text-gray-400">
                        {selectedTeam.status}
                      </p>
                    </div>

                    <button
                      onClick={() => updateStatus("Alert")}
                      className="w-full py-2 bg-red-600 rounded-lg"
                    >
                      🚨 Trigger Alert
                    </button>

                    <button
                      onClick={() => updateStatus("Active")}
                      className="w-full py-2 bg-green-600 rounded-lg"
                    >
                      ✅ Set Active
                    </button>
                  </div>
                )}
              </>
            )}
            {/*------------------- ACTIVITY LOG ------------------------------------*/}
            <div className="mt-6">
              <h3 className="text-sm text-gray-400 mb-3">Activity Log</h3>

              <div className="max-h-60 overflow-y-auto space-y-2">
                {activityLog.length === 0 ? (
                  <p className="text-xs text-gray-500">
                    No activity yet
                  </p>
                ) : (
                  activityLog.map((log) => (
                    <div
                      key={log.id}
                      className="bg-white/5 border border-white/10 p-2 rounded-lg text-xs"
                    >
                      <span className="text-purple-400">{log.team}</span>{" "}
                      {log.action}
                      <div className="text-gray-500 text-[10px]">
                        {log.time}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
      {show3D && (
        <div className="fixed inset-0 bg-black/80 z-50 flex flex-col">

          {/* HEADER */}
          <div className="flex justify-between items-center p-4 border-b border-white/10">
            <h2 className="text-lg text-white">3D Building View</h2>

            <button
              onClick={() => setShow3D(false)}
              className="px-3 py-1 bg-red-600 rounded"
            >
              Close
            </button>
          </div>

          {/* TEAM SELECT */}
          <div className="flex gap-4 p-4 justify-center">
            {teams.map((team) => (
              <button
                key={team.id}
                onClick={() => setSelectedTeam(team)}
                className="px-4 py-2 bg-purple-600 rounded"
              >
                {team.name}
              </button>
            ))}
          </div>

          {/* 3D CONTENT */}
          <div className="flex-1">
            <ThreeDView team={selectedTeam} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;