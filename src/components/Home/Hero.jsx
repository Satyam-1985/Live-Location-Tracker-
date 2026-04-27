import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* 🔥 Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[900px] h-[900px] bg-purple-700 rounded-full blur-[200px] opacity-40"></div>
      </div>

      {/* 🔹 Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-5">
        <h1
          onClick={() => navigate("/")}
          className="text-xl font-bold cursor-pointer hover:scale-105 transition"
        >
          📍 LiveTracker
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <span
            onClick={() => navigate("/")}
            className="hover:text-white transition duration-300 cursor-pointer"
          >
            Home
          </span>

          <span
            onClick={() => navigate("/features")}
            className="hover:text-white transition duration-300 cursor-pointer"
          >
            Features
          </span>

          <span
            onClick={() => navigate("/about")}
            className="hover:text-white transition duration-300 cursor-pointer"
          >
            About
          </span>

          <span
            onClick={() => navigate("/contact")}
            className="hover:text-white transition duration-300 cursor-pointer"
          >
            Contact
          </span>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="border border-gray-500 px-4 py-2 rounded-full 
          hover:bg-white hover:text-black 
          transition duration-300 ease-in-out 
          cursor-pointer hover:scale-105"
        >
          Login
        </button>
      </nav>

      {/* 🔹 Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 mt-20">

        {/* Tag */}
        <div className="px-4 py-1 border border-purple-500 rounded-full text-sm mb-6 
          hover:bg-purple-600 transition duration-300 cursor-pointer">
          🚀 REAL-TIME GPS TRACKING
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-4xl">
          Track Live Location <br />
          <span className="text-purple-400">
            Anytime, Anywhere
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-gray-400 max-w-xl">
          Share your real-time location securely with friends and family.
          Stay safe and connected with accurate live tracking.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex gap-4">

          {/* Primary Button */}
          <button
            onClick={() => navigate("/login")}
            className="bg-purple-600 px-6 py-3 rounded-full 
            hover:bg-purple-700 
            transition duration-300 ease-in-out 
            cursor-pointer hover:scale-110 
            hover:shadow-[0_0_20px_rgba(168,85,247,0.7)]"
          >
            Start Tracking
          </button>

          {/* Secondary Button */}
          <button
            onClick={() => navigate("/features")}
            className="border border-gray-500 px-6 py-3 rounded-full 
            hover:bg-white hover:text-black 
            transition duration-300 ease-in-out 
            cursor-pointer hover:scale-105"
          >
            View Demo
          </button>

        </div>
      </div>

    </div>
  );
};

export default Hero;