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
      setTeams(res.data);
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
        teamId: data.teamId.toString(),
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
          isArchived: form.isArchived,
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
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-md rounded-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {isEdit ? 'Edit Project' : 'Create Project'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Project Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Team</label>
          <select
            name="teamId"
            value={form.teamId}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Team</option>
            {teams.map(team => (
              <option key={team.teamId} value={team.teamId.toString()}>
                {team.teamName}
              </option>
            ))}
          </select>
        </div>

        {isEdit && (
          <div className="flex items-center">
            <input
              type="checkbox"
              name="isArchived"
              checked={form.isArchived}
              onChange={handleChange}
              className="mr-2 h-4 w-4 text-blue-600"
            />
            <label className="text-gray-700">Archive Project</label>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
        >
          {isEdit ? 'Update Project' : 'Create Project'}
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;
