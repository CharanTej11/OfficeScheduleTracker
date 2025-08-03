import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const ScheduleList = () => {
  const [schedules, setSchedules] = useState([]);
  const navigate = useNavigate();

  const fetchSchedules = async () => {
    try {
      const res = await axios.get('/schedules');
      setSchedules(res.data);
    } catch (err) {
      console.error('Error fetching schedules', err);
    }
  };

  const deleteSchedule = async (id) => {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      try {
        await axios.delete(`/schedules/${id}`);
        fetchSchedules();
      } catch (err) {
        console.error('Error deleting schedule', err);
      }
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <div>
      <h2>Schedules</h2>
      <button onClick={() => navigate('/schedules/create')}>Create Schedule</button>
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Project</th>
            <th>Date</th>
            <th>Hours</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map(schedule => (
            <tr key={schedule.id}>
              <td>{schedule.employeeName}</td>
              <td>{schedule.projectName}</td>
              <td>{schedule.date}</td>
              <td>{schedule.hours}</td>
              <td>
                <button onClick={() => navigate(`/schedules/edit/${schedule.id}`)}>Edit</button>
                <button onClick={() => deleteSchedule(schedule.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleList;
