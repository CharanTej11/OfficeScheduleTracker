import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const ScheduleList = () => {
  const [schedules, setSchedules] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showArchived, setShowArchived] = useState(false);
  const navigate = useNavigate();

  const fetchSchedules = async () => {
    try {
      const res = await axios.get('/schedules');
      const usersRes = await axios.get('/users');

      const schedulesWithNames = res.data.map(schedule => {
        const user = usersRes.data.find(u => u.id === schedule.userId);
        return {
          ...schedule,
          userName: user ? user.name : schedule.userId
        };
      });

      setSchedules(schedulesWithNames);
      filterSchedules(searchTerm, showArchived, schedulesWithNames);
    } catch (err) {
      console.error('Error fetching schedules:', err);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const filterSchedules = (search, archivedOnly, sourceSchedules) => {
    let filtered = sourceSchedules ?? schedules;

    if (archivedOnly) {
      filtered = filtered.filter(s => s.isArchived);
    }

    if (search.trim() !== '') {
      filtered = filtered.filter(schedule =>
        schedule.userName?.toLowerCase().startsWith(search.toLowerCase())
      );
    }

    setFilteredSchedules(filtered);
  };

  useEffect(() => {
    filterSchedules(searchTerm, showArchived);
  }, [searchTerm, showArchived]);

  const handleEdit = (id) => {
    navigate(`/schedules/edit/${id}`);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/schedules/${id}`);
      fetchSchedules(); // refresh list
    } catch (err) {
      console.error('Error deleting schedule:', err);
    }
  };

  return (
    <div>
      <h2>Schedules</h2>

      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => setShowArchived(prev => !prev)}>
          {showArchived ? 'Show All Schedules' : 'View Archived Schedules'}
        </button>
        <button onClick={() => navigate('/schedules/create')} style={{ marginLeft: '10px' }}>
          Add Schedule
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by employee name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '10px', padding: '5px', width: '300px' }}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Mon</th>
            <th>Tue</th>
            <th>Wed</th>
            <th>Thu</th>
            <th>Fri</th>
            <th>Notes</th>
            <th>Created At</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredSchedules.map(schedule => (
            <tr key={schedule.scheduleId}>
              <td>{schedule.userName}</td>
              <td>{schedule.isMondayOnSite ? 'Yes' : 'No'}</td>
              <td>{schedule.isTuesdayOnSite ? 'Yes' : 'No'}</td>
              <td>{schedule.isWednesdayOnSite ? 'Yes' : 'No'}</td>
              <td>{schedule.isThursdayOnSite ? 'Yes' : 'No'}</td>
              <td>{schedule.isFridayOnSite ? 'Yes' : 'No'}</td>
              <td>{schedule.notes}</td>
              <td>{new Date(schedule.createdAt).toLocaleString()}</td>
              <td>{new Date(schedule.updatedAt).toLocaleString()}</td>
              <td>
                <button onClick={() => handleEdit(schedule.scheduleId)}>Edit</button>
                <button onClick={() => handleDelete(schedule.scheduleId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleList;
