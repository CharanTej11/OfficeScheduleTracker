// import '../styles/DashboardManager.css';
import { Link } from 'react-router-dom';

const DashboardManager = () => (
  <div >
    <h2>Manager Dashboard</h2>
    <ul>
     
      <li><Link to="/employees">Manage Employees</Link></li>
      <li><Link to="/teams">Manage Teams</Link></li>
      <li><Link to="/schedules">Manage Schedules</Link></li>
      <li><Link to="/projects">Manage Projects</Link></li>
    </ul>
  </div>
);

export default DashboardManager;
