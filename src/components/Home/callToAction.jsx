import React from "react";

const CallToAction = () => {
    return (
        <div className="relative bg-black text-white py-20 overflow-hidden">

            {/* 🔥 Background Glow (Same as Hero) */}
            <div className="absolute inset-0 flex justify-center items-center">
                <div className="w-[700px] h-[700px] bg-purple-700 rounded-full blur-[200px] opacity-30"></div>
            </div>

            {/* CTA Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-800 rounded-2xl p-10">

                {/* Text */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                        Start Tracking in <br />
                        <span className="text-purple-400">
                            Real-Time Now
                        </span>
                    </h1>

                    <p className="mt-4 text-gray-400 max-w-md">
                        Share your live location securely with friends and family.
                        Stay connected and safe anytime, anywhere.
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">

                    {/* Primary Button */}
                    <button className="bg-purple-600 px-6 py-3 rounded-full 
                        hover:bg-purple-700 
                        transition duration-300 ease-in-out 
                        cursor-pointer hover:scale-110 
                        hover:shadow-[0_0_20px_rgba(168,85,247,0.7)]">
                        Start Tracking
                    </button>

                    {/* Secondary Button */}
                    <button className="border border-gray-500 px-6 py-3 rounded-full 
                        hover:bg-white hover:text-black 
                        transition duration-300 ease-in-out 
                        cursor-pointer hover:scale-105">
                        View Map
                    </button>

                </div>
            </div>
        </div>
    );
};

export default CallToAction;