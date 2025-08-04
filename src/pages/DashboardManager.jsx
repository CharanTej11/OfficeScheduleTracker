import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaProjectDiagram, FaCalendarAlt, FaUsersCog } from 'react-icons/fa';

const DashboardManager = () => {
  const cards = [
    {
      title: 'Manage Employees',
      link: '/employees',
      icon: <FaUsers className="text-3xl text-indigo-600" />,
      color: 'bg-indigo-100 hover:bg-indigo-200'
    },
    {
      title: 'Manage Teams',
      link: '/teams',
      icon: <FaUsersCog className="text-3xl text-purple-600" />,
      color: 'bg-purple-100 hover:bg-purple-200'
    },
    {
      title: 'Manage Schedules',
      link: '/schedules',
      icon: <FaCalendarAlt className="text-3xl text-pink-600" />,
      color: 'bg-pink-100 hover:bg-pink-200'
    },
    {
      title: 'Manage Projects',
      link: '/projects',
      icon: <FaProjectDiagram className="text-3xl text-orange-500" />,
      color: 'bg-orange-100 hover:bg-orange-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800">
          🧠 Office Schedule Tracker
        </h1>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          Welcome, Manager! Use the options below to manage your teams, projects, and schedules efficiently.
        </p>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
        {cards.map((card, index) => (
          <Link
            to={card.link}
            key={index}
            className={`flex items-center gap-4 p-6 rounded-xl shadow-md transition duration-300 transform hover:-translate-y-1 ${card.color}`}
          >
            {card.icon}
            <span className="text-xl font-semibold text-gray-800">{card.title}</span>
          </Link>
        ))}
      </div>

      <footer className="mt-16 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Your Startup Name · All rights reserved.
      </footer>
    </div>
  );
};

export default DashboardManager;
