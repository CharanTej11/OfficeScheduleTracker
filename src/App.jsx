import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardManager from './pages/DashboardManager';
import DashboardEmployee from './pages/DashboardEmployee';
import PrivateRoute from './auth/PrivateRoute';
import { AuthProvider } from './auth/AuthContext';
import EmployeeList from './components/employees/EmployeeList';
import EmployeeForm from './components/employees/EmployeeForm';
import TeamList from './components/teams/TeamList';
import TeamForm from './components/teams/TeamForm';
// import TeamList from './components/teams/TeamList';
// import TeamForm from './components/teams/TeamForm';
import ScheduleList from './components/schedules/ScheduleList';
import ScheduleForm from './components/schedules/ScheduleForm';
import ProjectList from './components/projects/ProjectList';
import ProjectForm from './components/projects/ProjectForm';
import Home from './pages/Home';
import RegisterPage from './pages/RegisterPage';

import React from 'react';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* ToastContainer must be outside Routes */}
        <ToastContainer position="top-right" autoClose={3000} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Employee Dashboard */}
          <Route
            path="/employee"
            element={
              <PrivateRoute role="Employee">
                <DashboardEmployee />
              </PrivateRoute>
            }
          />

          {/* Manager Dashboard */}
          <Route
            path="/manager"
            element={
              <PrivateRoute role="Manager">
                <DashboardManager />
              </PrivateRoute>
            }
          />

          {/* Manager Routes - Protected */}
          <Route
            path="/employees"
            element={
              <PrivateRoute role="Manager">
                <EmployeeList />
              </PrivateRoute>
            }
          />
          <Route
            path="/employees/create"
            element={
              <PrivateRoute role="Manager">
                <EmployeeForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/employees/edit/:id"
            element={
              <PrivateRoute role="Manager">
                <EmployeeForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/teams"
            element={
              <PrivateRoute role="Manager">
                <TeamList />
              </PrivateRoute>
            }

          />
          <Route
            path="/teams/create"
            element={
              <PrivateRoute role="Manager">
                <TeamForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/teams/edit/:id"
            element={
              <PrivateRoute role="Manager">
                <TeamForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/schedules"
            element={
              <PrivateRoute role="Manager">
                <ScheduleList />
              </PrivateRoute>
            }
          />
          <Route
            path="/schedules/create"
            element={
              <PrivateRoute role="Manager">
                <ScheduleForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/schedules/edit/:id"
            element={
              <PrivateRoute role="Manager">
                <ScheduleForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/projects"
            element={
              <PrivateRoute role="Manager">
                <ProjectList />
              </PrivateRoute>
            }
          />
          <Route
            path="/projects/create"
            element={
              <PrivateRoute role="Manager">
                <ProjectForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/projects/edit/:id"
            element={
              <PrivateRoute role="Manager">
                <ProjectForm />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
