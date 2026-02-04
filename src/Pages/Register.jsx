import React from 'react'
import { User, Mail, Lock, Chrome } from "lucide-react"
import { Link } from "react-router-dom"

export default function Register() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 flex items-center justify-center">
      <div className="backdrop-blur-xl bg-white/70 border border-gray-200 p-8 rounded-2xl w-[360px] shadow-2xl text-gray-800">

        <h2 className="text-3xl font-bold text-center mb-6 text-indigo-600">
          Create Account ✨
        </h2>

        <form className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-3 text-gray-500" size={18} />
            <input
              placeholder="Full Name"
              className="w-full bg-white text-gray-800 placeholder-gray-400 pl-11 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-3 text-gray-500" size={18} />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-white text-gray-800 placeholder-gray-400 pl-11 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3 text-gray-500" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white text-gray-800 placeholder-gray-400 pl-11 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition">
            Register
          </button>
        </form>

        <div className="text-center text-gray-400 my-4">or</div>

        <button className="w-full flex items-center justify-center gap-3 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
          <Chrome size={18} />
          Continue with Google
        </button>

        <p className="text-center text-gray-500 mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
