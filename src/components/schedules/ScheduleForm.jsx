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
    isArchived: false,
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
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        {isEdit ? 'Edit Schedule' : 'Create Schedule'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Select Employee</label>
          <select
            name="userId"
            value={form.userId}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select --</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>
                {emp.name || emp.id}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">On-Site Days</label>
          <div className="grid grid-cols-2 gap-2">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
              <label key={day} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name={`is${day}OnSite`}
                  checked={form[`is${day}OnSite`]}
                  onChange={handleChange}
                  className="accent-blue-500"
                />
                {day}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Notes</label>
          <textarea
            name="notes"
            rows="4"
            value={form.notes}
            onChange={handleChange}
            placeholder="Enter any additional notes..."
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {isEdit && (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isArchived"
              checked={form.isArchived}
              onChange={handleChange}
              className="accent-red-500"
            />
            <label className="text-gray-700">Archive Schedule</label>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
        >
          {isEdit ? 'Update Schedule' : 'Create Schedule'}
        </button>
      </form>
    </div>
  );
};

export default ScheduleForm;
