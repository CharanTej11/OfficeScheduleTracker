import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { useNavigate, useParams } from 'react-router-dom';

const ScheduleForm = () => {
  const [schedule, setSchedule] = useState({
    employeeId: '',
    projectId: '',
    date: '',
    hours: ''
  });
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  const navigate = useNavigate();
  const { id } = useParams();

  const fetchEmployeesAndProjects = async () => {
    try {
      const [empRes, projRes] = await Promise.all([
        axios.get('/users'),     // Should return employee list
        axios.get('/projects')   // Should return project list
      ]);
      setEmployees(empRes.data.filter(u => !u.isManager)); // only employees
      setProjects(projRes.data);
    } catch (err) {
      console.error('Error loading employees or projects', err);
    }
  };

  const fetchSchedule = async () => {
    try {
      const res = await axios.get(`/schedules/${id}`);
      setSchedule(res.data);
    } catch (err) {
      console.error('Error fetching schedule', err);
    }
  };

  useEffect(() => {
    fetchEmployeesAndProjects();
    if (id) fetchSchedule();
  }, [id]);

  const handleChange = (e) => {
    setSchedule({ ...schedule, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(`/schedules/${id}`, schedule);
      } else {
        await axios.post('/schedules', schedule);
      }
      navigate('/schedules');
    } catch (err) {
      console.error('Error saving schedule', err);
    }
  };

  return (
    <div>
      <h2>{id ? 'Edit' : 'Create'} Schedule</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Employee:</label>
          <select name="employeeId" value={schedule.employeeId} onChange={handleChange} required>
            <option value="">Select</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Project:</label>
          <select name="projectId" value={schedule.projectId} onChange={handleChange} required>
            <option value="">Select</option>
            {projects.map(proj => (
              <option key={proj.id} value={proj.id}>{proj.projectName}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Date:</label>
          <input type="date" name="date" value={schedule.date} onChange={handleChange} required />
        </div>

        <div>
          <label>Hours:</label>
          <input type="number" name="hours" value={schedule.hours} onChange={handleChange} required />
        </div>

        <button type="submit">Save</button>
        <button onClick={() => navigate('/schedules')}>Cancel</button>
      </form>
    </div>
  );
};

export default ScheduleForm;
