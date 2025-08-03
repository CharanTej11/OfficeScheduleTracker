// src/components/projects/ProjectList.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('/Projects');
        setProjects(res.data);
      } catch (err) {
        console.error('Error fetching projects:', err);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div>
      <h2>Projects</h2>
      <Link to="/projects/create">Create New Project</Link>
      <ul>
        {projects.map(proj => (
          <li key={proj.projectId}>
            <strong>{proj.name}</strong> - {proj.description}
            <br />
            <Link to={`/projects/edit/${proj.projectId}`}>Edit</Link>
            <br />
            <span>Archived: {proj.isArchived ? 'Yes' : 'No'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectList;
