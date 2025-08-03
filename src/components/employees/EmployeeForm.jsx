import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../api/axios';
// import '../../styles/EmployeeForm.css';

const EmployeeForm = () => {
  const { id } = useParams(); // for edit
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Employee',
    teamId: ''
  });

  const [teams, setTeams] = useState([]);

  const fetchEmployee = async () => {
    try {
      const res = await axios.get(`/users/${id}`);
      setForm(res.data);
    } catch (error) {
      console.error('Failed to fetch employee:', error);
    }
  };

  const fetchTeams = async () => {
    try {
      const res = await axios.get('/teams');
      console.log('Fetched teams:', res.data);
      setTeams(res.data);
    } catch (error) {
      console.error('Failed to fetch teams:', error);
    }
  };

 useEffect(() => {
  const fetchData = async () => {
    try {
      const teamRes = await axios.get('/teams');
      setTeams(teamRes.data);

      if (isEdit) {
        const employeeRes = await axios.get(`/Users/${id}`);
        setForm(employeeRes.data);
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
    }
  };

  fetchData();
}, [id, isEdit]);


  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`/Users/${id}`, form);
      } else {
        await axios.post('/Users', form);
      }
      navigate('/employees');
    } catch (err) {
      console.error('Failed to submit:', err);
    }
  };

 return (
  <div className="employee-form-container">
    <h2>{isEdit ? 'Edit' : 'Create'} Employee</h2>
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        required
      />
      {!isEdit && (
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
        />
      )}
      <select
        name="teamId"
        value={form.teamId}
        onChange={handleChange}
        required
      >
        <option value="">Select Team</option>
        {teams.map(team => (
          <option key={team.teamId} value={team.teamId}>
            {team.teamName}
          </option>
        ))}
      </select>
      <button type="submit">{isEdit ? 'Update' : 'Create'}</button>
    </form>
  </div>
);
  }
export default EmployeeForm;
