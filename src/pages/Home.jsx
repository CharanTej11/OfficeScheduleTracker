import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex flex-col justify-center items-center p-6 text-gray-900 font-inter">
      <div className="bg-white shadow-2xl rounded-3xl p-10 md:p-12 lg:p-16 max-w-2xl w-full text-center transform transition-transform duration-500 hover:scale-[1.02] focus-within:ring-4 focus-within:ring-purple-300 focus-within:ring-opacity-60">
        {/* Logo / Icon */}
        <div className="mb-8">
          <div className="text-6xl sm:text-7xl text-blue-600 animate-bounce-subtle">
            🏢 {/* Office building emoji */}
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
          Office Schedule Tracker
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-gray-700 mb-10 leading-relaxed max-w-prose mx-auto">
          Effortlessly manage employee schedules, track visits, and organize team workflows. Log in as a Manager or Employee to begin.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
          <Link to="/login" className="w-full sm:w-auto">
            <button className="px-10 py-4 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-75 active:scale-95">
              Login
            </button>
          </Link>
          <Link to="/register" className="w-full sm:w-auto">
            <button className="px-10 py-4 w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-75 active:scale-95">
              Register
            </button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-sm text-gray-600">
        © {new Date().getFullYear()} Office Schedule App · Built with ❤️
      </footer>
    </div>
  );
};

export default Home;