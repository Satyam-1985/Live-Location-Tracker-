import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ThreeDView from "../components/ThreeDView";

const ThreeDPage = () => {
  const { team } = useParams();
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-black text-white flex flex-col">

      {/* HEADER */}
      <div className="flex justify-between items-center p-4 border-b border-white/10">
        <h2 className="text-lg capitalize">{team} Building View</h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="px-3 py-1 bg-red-600 rounded"
        >
          Back
        </button>
      </div>

      {/* 3D */}
      <div className="flex-1">
        <ThreeDView team={team} />
      </div>
    </div>
  );
};

export default ThreeDPage;