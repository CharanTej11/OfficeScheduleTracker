import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../api/axios';

const TeamForm = () => {
  const { id } = useParams(); // used for edit
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    teamId: '',       // ✅ must match your DTO
    teamName: '',
    userId: ''
  });

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchTeam = async () => {
    try {
      const response = await axios.get(`/teams/${id}`);
      setForm({
        teamId: response.data.teamId, // ✅ match DTO
        teamName: response.data.teamName,
        userId: response.data.userId
      });
    } catch (error) {
      console.error('Failed to fetch team:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
    if (isEdit) {
      fetchTeam();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Set selected user's role to Manager
      if (form.userId) {
        const userRes = await axios.get(`/users/${form.userId}`);
        const user = userRes.data;

        const updatedUser = {
          ...user,
          role: 'Manager',
          isManager: true
        };

        await axios.put(`/users/${form.userId}`, updatedUser);
      }

      if (isEdit) {
        await axios.put(`/teams/${id}`, form); // ✅ uses `teamId`
      } else {
        await axios.post('/teams', form);
      }

      navigate('/teams');
    } catch (err) {
      console.error('Failed to submit team:', err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-8 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">
        {isEdit ? 'Edit Team' : 'Create Team'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-600 font-medium mb-2">Team Name</label>
          <input
            type="text"
            value={form.teamName}
            onChange={(e) => setForm({ ...form, teamName: e.target.value })}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
            placeholder="Enter team name"
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-2">Manager</label>
          <select
            value={form.userId}
            onChange={(e) => setForm({ ...form, userId: e.target.value })}
            required
            className="w-full px-4 py-2 border rounded-md bg-white focus:outline-none focus:ring focus:border-blue-400"
          >
            <option value="">-- Select Manager --</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.fullName || user.username || user.email}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200"
        >
          {isEdit ? 'Update Team' : 'Create Team'}
        </button>
      </form>
    </div>
  );
};

export default TeamForm;