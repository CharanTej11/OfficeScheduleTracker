import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import EmployeeForm from './EmployeeForm';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('/Users/');
      setEmployees(res.data);
      console.log('Fetched employees:', res.data);
    } catch (err) {
      console.error('Error fetching employees:', err);
    }
  };

  const deleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        console.log('Deleting employee with ID:', id);
        await axios.delete(`/Users/${id}`);
        fetchEmployees();
      } catch (err) {
        console.error('Error deleting employee:', err);
      }
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="employee-list">
      <h2>Employees</h2>
      <Link to="/employees/create">
        <button>Create Employee</button>
      </Link>
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            <strong>ID:</strong> {emp.id} | <strong>Name:</strong> {emp.name} | <strong>Email:</strong> {emp.email}
            <div style={{ marginTop: '5px' }}>
              <Link to={`/employees/edit/${emp.id}`}>
                <button style={{ marginRight: '10px' }}>Edit</button>
              </Link>
              <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeeList;
