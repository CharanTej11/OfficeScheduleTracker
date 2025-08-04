import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { jwtDecode } from 'jwt-decode';

const DashboardEmployee = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUserIdFromToken = () => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const decoded = jwtDecode(token);
      return decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || decoded.sub;
    } catch (err) {
      console.error("Invalid token:", err);
      return null;
    }
  };

  useEffect(() => {
    const fetchSchedules = async () => {
      const userId = getUserIdFromToken();
      if (!userId) return;

      try {
        const response = await axios.get(`/schedules/user/${userId}`);
        setSchedules(response.data);
      } catch (error) {
        console.error("Failed to fetch schedules:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-medium text-gray-700">
        Loading your schedule...
      </div>
    );
  }

  if (!schedules || schedules.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg text-gray-500">
        No schedule found for you.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-indigo-800 mb-6 text-center">🧑‍💼 Employee Dashboard</h2>
        <h3 className="text-xl font-semibold text-gray-700 mb-8 text-center">
          Your Weekly Office Visit Schedule
        </h3>

        <div className="space-y-6">
          {schedules.map(schedule => (
            <div key={schedule.scheduleId} className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-700 text-sm sm:text-base">
                <li><strong>Monday:</strong> {schedule.isMondayOnSite ? 'On Site' : 'Remote'}</li>
                <li><strong>Tuesday:</strong> {schedule.isTuesdayOnSite ? 'On Site' : 'Remote'}</li>
                <li><strong>Wednesday:</strong> {schedule.isWednesdayOnSite ? 'On Site' : 'Remote'}</li>
                <li><strong>Thursday:</strong> {schedule.isThursdayOnSite ? 'On Site' : 'Remote'}</li>
                <li><strong>Friday:</strong> {schedule.isFridayOnSite ? 'On Site' : 'Remote'}</li>
              </ul>

              {schedule.notes && (
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-indigo-700 mb-1">Notes:</h4>
                  <p className="text-gray-600 text-sm">{schedule.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardEmployee;
