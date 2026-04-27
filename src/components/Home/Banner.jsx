import React from "react";
import { MapPin } from "lucide-react";

function Banner() {
  return (
    <div className="relative bg-black text-white overflow-hidden">

      {/* 🔥 SAME Glow Style as Hero */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="w-[800px] h-[300px] bg-purple-700 rounded-full blur-[200px] opacity-30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex justify-center items-center gap-2 py-3 text-sm md:text-base">

        <MapPin 
          size={18} 
          className="text-purple-400 transition duration-300 hover:scale-110 cursor-pointer" 
        />

        <p className="text-gray-300 hover:text-white transition duration-300 cursor-pointer">
           Live Location Tracker 
        </p>

      </div>
    </div>
  );
}

export default Banner;