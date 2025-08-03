import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { useNavigate, useParams } from 'react-router-dom';

const ScheduleForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    userId: '',
    isMondayOnSite: false,
    isTuesdayOnSite: false,
    isWednesdayOnSite: false,
    isThursdayOnSite: false,
    isFridayOnSite: false,
    notes: '',
    isArchived: false, // added
  });

  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('/Users');
      const onlyEmployees = res.data.filter(user => user.role === 'Employee');
      setEmployees(onlyEmployees);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const fetchSchedule = async () => {
    try {
      const res = await axios.get(`/schedules/${id}`);
      setForm(res.data);
    } catch (err) {
      console.error('Error fetching schedule:', err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await fetchEmployees();
      if (isEdit) await fetchSchedule();
    };
    fetchData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`/schedules/${id}`, form);
      } else {
        await axios.post('/schedules', form);
      }
      navigate('/schedules');
    } catch (err) {
      console.error('Error submitting schedule:', err);
    }
  };

  return (
    <div>
      <h2>{isEdit ? 'Edit' : 'Create'} Schedule</h2>
      <form onSubmit={handleSubmit}>
        <label>User</label>
        <select name="userId" value={form.userId} onChange={handleChange} required>
          <option value="">Select Employee</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>
              {emp.name || emp.id}
            </option>
          ))}
        </select>

        <label>
          <input type="checkbox" name="isMondayOnSite" checked={form.isMondayOnSite} onChange={handleChange} />
          Monday On Site
        </label>
        <label>
          <input type="checkbox" name="isTuesdayOnSite" checked={form.isTuesdayOnSite} onChange={handleChange} />
          Tuesday On Site
        </label>
        <label>
          <input type="checkbox" name="isWednesdayOnSite" checked={form.isWednesdayOnSite} onChange={handleChange} />
          Wednesday On Site
        </label>
        <label>
          <input type="checkbox" name="isThursdayOnSite" checked={form.isThursdayOnSite} onChange={handleChange} />
          Thursday On Site
        </label>
        <label>
          <input type="checkbox" name="isFridayOnSite" checked={form.isFridayOnSite} onChange={handleChange} />
          Friday On Site
        </label>

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />

        {isEdit && (
          <label>
            <input
              type="checkbox"
              name="isArchived"
              checked={form.isArchived}
              onChange={handleChange}
            />
            Archive Schedule
          </label>
        )}

        <button type="submit">{isEdit ? 'Update' : 'Create'}</button>
      </form>
    </div>
  );
};

export default ScheduleForm;
