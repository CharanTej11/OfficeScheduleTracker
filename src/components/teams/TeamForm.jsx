import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../api/axios';

const TeamForm = () => {
  const { id } = useParams(); // for edit
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    teamName: '',
    userId: '' // Manager
  });

  const [users, setUsers] = useState([]);

  // Load users to populate manager dropdown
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

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // 1. Fetch the selected manager's details
      if (form.userId) {
        const userRes = await axios.get(`/users/${form.userId}`);
        const user = userRes.data;

        // 2. Update the role and isManager fields
        const updatedUser = {
          ...user,
          role: 'Manager',
          isManager: true
        };

        // 3. Send PUT request to update user
        await axios.put(`/users/${form.userId}`, updatedUser);
      }

      // 4. Create or update team
      if (isEdit) {
        await axios.put(`/teams/${id}`, form);
      } else {
        await axios.post('/teams', form);
      }

      navigate('/teams');
    } catch (err) {
      console.error('Failed to submit team:', err);
    }
  };

  return (
    <div>
      <h2>{isEdit ? 'Edit Team' : 'Create Team'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Team Name:</label>
          <input
            type="text"
            value={form.teamName}
            onChange={(e) => setForm({ ...form, teamName: e.target.value })}
            required
          />
        </div>
        <div>
          <label>Manager:</label>
          <select
            value={form.userId}
            onChange={(e) => setForm({ ...form, userId: e.target.value })}
            required
          >
            <option value="">-- Select Manager --</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.fullName || user.username || user.email}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">{isEdit ? 'Update' : 'Create'} Team</button>
      </form>
    </div>
  );
};

export default TeamForm;
