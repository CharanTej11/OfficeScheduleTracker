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
      // Prefer standard JWT claim types for ID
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
  }, []); // Empty dependency array ensures it runs once

  if (loading) return <p>Loading schedules...</p>;
  if (!schedules || schedules.length === 0) return <p>No schedule found for you.</p>;

  return (
    <div>
      <h2>Employee Dashboard</h2>
      <h3>Your Weekly Office Visit Schedule</h3>

      {schedules.map(schedule => (
        <div key={schedule.scheduleId} style={{ marginBottom: '1.5rem' }}>
          <ul>
            <li><strong>Monday:</strong> {schedule.isMondayOnSite ? 'On Site' : 'Remote'}</li>
            <li><strong>Tuesday:</strong> {schedule.isTuesdayOnSite ? 'On Site' : 'Remote'}</li>
            <li><strong>Wednesday:</strong> {schedule.isWednesdayOnSite ? 'On Site' : 'Remote'}</li>
            <li><strong>Thursday:</strong> {schedule.isThursdayOnSite ? 'On Site' : 'Remote'}</li>
            <li><strong>Friday:</strong> {schedule.isFridayOnSite ? 'On Site' : 'Remote'}</li>
          </ul>
          {schedule.notes && (
            <>
              <h4>Notes:</h4>
              <p>{schedule.notes}</p>
            </>
          )}
          <hr />
        </div>
      ))}
    </div>
  );
};

export default DashboardEmployee;
