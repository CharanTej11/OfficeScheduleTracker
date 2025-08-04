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
      fetchSchedules();
    } catch (err) {
      console.error('Error deleting schedule:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Schedules</h2>
        <div className="space-x-2">
          <button
            onClick={() => setShowArchived(prev => !prev)}
            className={`px-4 py-2 rounded-md text-sm font-medium ${showArchived ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-800'} hover:bg-yellow-600`}
          >
            {showArchived ? 'Show All Schedules' : 'View Archived Schedules'}
          </button>
          <button
            onClick={() => navigate('/schedules/create')}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            Add Schedule
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search by employee name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-6 px-4 py-2 w-full sm:w-96 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-700 border rounded-md shadow-sm">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Mon</th>
              <th className="px-4 py-3">Tue</th>
              <th className="px-4 py-3">Wed</th>
              <th className="px-4 py-3">Thu</th>
              <th className="px-4 py-3">Fri</th>
              <th className="px-4 py-3">Notes</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredSchedules.map(schedule => (
              <tr key={schedule.scheduleId} className="hover:bg-gray-50">
                <td className="px-4 py-2">{schedule.userName}</td>
                <td className="px-4 py-2">{schedule.isMondayOnSite ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2">{schedule.isTuesdayOnSite ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2">{schedule.isWednesdayOnSite ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2">{schedule.isThursdayOnSite ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2">{schedule.isFridayOnSite ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2">{schedule.notes}</td>
                <td className="px-4 py-2">{new Date(schedule.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-2">{new Date(schedule.updatedAt).toLocaleDateString()}</td>
                <td className="px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(schedule.scheduleId)}
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(schedule.scheduleId)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredSchedules.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center py-4 text-gray-500">
                  No schedules found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScheduleList;
