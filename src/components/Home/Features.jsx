import React from "react";

const Features = () => {

    const featuresData = [
        {
            icon: "📍",
            title: "Real-Time Tracking",
            description: "Track live location instantly with high accuracy using GPS."
        },
        {
            icon: "🔒",
            title: "Secure Sharing",
            description: "Share your location safely with trusted people only."
        },
        {
            icon: "🗺️",
            title: "Interactive Map",
            description: "View live location on map with smooth and dynamic updates."
        },
        {
            icon: "⚡",
            title: "Fast Updates",
            description: "Get instant location updates without delay."
        },
        {
            icon: "👥",
            title: "Multiple Users",
            description: "Track multiple users at the same time easily."
        },
        {
            icon: "📱",
            title: "Mobile Friendly",
            description: "Works perfectly on all devices and screen sizes."
        }
    ];

    return (
        <div className="relative bg-black text-white py-20 overflow-hidden">

            {/* 🔥 Background Glow (Same as Hero) */}
            <div className="absolute inset-0 flex justify-center items-center">
                <div className="w-[800px] h-[800px] bg-purple-700 rounded-full blur-[200px] opacity-30"></div>
            </div>

            {/* Heading */}
            <div className="relative z-10 text-center px-6">
                <p className="inline-block px-4 py-1 text-sm border border-purple-500 rounded-full text-purple-400 mb-4">
                    FEATURES
                </p>

                <h2 className="text-4xl font-bold">
                    Powerful Tracking Features
                </h2>

                <p className="text-gray-400 mt-4 max-w-xl mx-auto">
                    Everything you need to track, share and stay connected in real-time.
                </p>
            </div>

            {/* Features Grid */}
            <div className="relative z-10 mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 md:px-16">

                {featuresData.map((feature, index) => (
                    <div
                        key={index}
                        className="group p-[1px] rounded-xl bg-gradient-to-br from-purple-600 to-indigo-800 
                        hover:scale-105 transition duration-300 cursor-pointer"
                    >
                        <div className="bg-black border border-gray-800 rounded-xl p-6 h-full 
                        hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] transition duration-300">

                            {/* Icon */}
                            <div className="text-3xl mb-4 group-hover:scale-110 transition duration-300">
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-semibold mb-2">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm">
                                {feature.description}
                            </p>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default Features;