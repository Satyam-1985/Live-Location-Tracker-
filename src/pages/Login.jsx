import React, { useState } from "react";
import { User, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
    const navigate = useNavigate();

    const [state, setState] = useState("login");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // ✅ Basic authentication logic (frontend-only)
        if (!formData.email || !formData.password) {
            alert("Please fill all required fields");
            return;
        }

        if (state === "register") {
            // Simulate signup (store user)
            localStorage.setItem(
                "user",
                JSON.stringify({
                    name: formData.name || "User",
                    email: formData.email,
                    password: formData.password
                })
            );

            alert("Account created successfully!");
            setState("login");
            return;
        }

        // LOGIN LOGIC
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (
            storedUser &&
            storedUser.email === formData.email &&
            storedUser.password === formData.password
        ) {
            alert("Login successful!");
            navigate("/dashboard");
        } else {
            alert("Invalid credentials!");
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">

            {/* 🔥 Background Glow */}
            <div className="absolute w-[800px] h-[800px] bg-purple-700 opacity-30 blur-[200px] rounded-full"></div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-10 shadow-xl"
            >

                {/* Title */}
                <h1 className="text-3xl font-semibold text-center">
                    {state === "login" ? "Welcome Back 👋" : "Create Account 🚀"}
                </h1>

                <p className="text-gray-400 text-sm mt-2 text-center">
                    {state === "login"
                        ? "Login to continue tracking"
                        : "Sign up to start live tracking"}
                </p>

                {/* Name (Signup only) */}
                {state !== "login" && (
                    <div className="mt-6 flex items-center bg-white/5 border border-white/10 rounded-full px-4 h-12 focus-within:border-purple-500 transition">
                        <User className="text-purple-400 mr-3" size={18} />
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            className="w-full bg-transparent outline-none text-white placeholder-gray-400"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                )}

                {/* Email */}
                <div className="mt-4 flex items-center bg-white/5 border border-white/10 rounded-full px-4 h-12 focus-within:border-purple-500 transition">
                    <Mail className="text-purple-400 mr-3" size={18} />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="w-full bg-transparent outline-none text-white placeholder-gray-400"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Password */}
                <div className="mt-4 flex items-center bg-white/5 border border-white/10 rounded-full px-4 h-12 focus-within:border-purple-500 transition">
                    <Lock className="text-purple-400 mr-3" size={18} />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="w-full bg-transparent outline-none text-white placeholder-gray-400"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="mt-6 w-full py-3 rounded-full bg-purple-600 hover:bg-purple-700 transition duration-300 cursor-pointer hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.7)]"
                >
                    {state === "login" ? "Login" : "Sign Up"}
                </button>

                {/* Switch */}
                <p
                    onClick={() =>
                        setState(prev => (prev === "login" ? "register" : "login"))
                    }
                    className="text-gray-400 text-sm mt-5 text-center cursor-pointer"
                >
                    {state === "login"
                        ? "Don't have an account?"
                        : "Already have an account?"}
                    <span className="text-purple-400 hover:underline ml-1">
                        Click here
                    </span>
                </p>
            </form>
        </div>
    );
};

export default LoginForm;