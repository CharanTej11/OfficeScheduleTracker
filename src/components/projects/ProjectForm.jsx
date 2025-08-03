// src/components/projects/ProjectForm.js
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../api/axios';

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: '',
    description: '',
    teamId: '',
    isArchived: false,
  });

  const [teams, setTeams] = useState([]);

  const fetchTeams = async () => {
  try {
    const res = await axios.get('/Teams');
    setTeams(res.data); // should contain list of all teams
  } catch (err) {
    console.error('Error fetching teams:', err);
  }
};

 const fetchProject = async () => {
  try {
    const res = await axios.get(`/Projects/${id}`);
    const data = res.data;
    setForm({
      ...data,
      teamId: data.teamId.toString(), // Needed for dropdown selection
    });
  } catch (err) {
    console.error('Error fetching project:', err);
  }
};


  useEffect(() => {
    fetchTeams();
    if (isEdit) fetchProject();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (isEdit) {
      const updateDto = {
        projectId: parseInt(id),
        name: form.name,
        description: form.description,
        teamId: parseInt(form.teamId),
        isArchived: form.isArchived
      };
      await axios.put(`/Projects/${id}`, updateDto);
    } else {
      const createDto = {
        name: form.name,
        description: form.description,
        teamId: parseInt(form.teamId),
      };
      await axios.post('/Projects', createDto);
    }
    navigate('/projects');
  } catch (err) {
    console.error('Error submitting project:', err.response?.data || err.message);
  }
};


  return (
    <div>
      <h2>{isEdit ? 'Edit' : 'Create'} Project</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Description:</label>
        <textarea name="description" value={form.description} onChange={handleChange} />

        <label>Team:</label>
       <select name="teamId" value={form.teamId} onChange={handleChange} required>
  <option value="">Select Team</option>
  {teams.map(team => (
    <option key={team.teamId} value={team.teamId.toString()}>
      {team.teamName}
    </option>
  ))}
</select>

        {isEdit && (
          <label>
            <input type="checkbox" name="isArchived" checked={form.isArchived} onChange={handleChange} />
            Archive Project
          </label>
        )}

        <button type="submit">{isEdit ? 'Update' : 'Create'}</button>
      </form>
    </div>
  );
};

export default ProjectForm;
