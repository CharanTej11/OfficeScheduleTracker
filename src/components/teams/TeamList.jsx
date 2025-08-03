import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { Link } from 'react-router-dom';

const TeamList = () => {
  const [teams, setTeams] = useState([]);

  const fetchTeams = async () => {
    try {
      const response = await axios.get('/Teams');
      const data = response.data;

      // Filter out invalid teams without teamId
      const validTeams = data.filter((team) => team?.teamId);
      setTeams(validTeams);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  };

  const deleteTeam = async (teamId) => {
    if (!teamId) {
      console.error("Cannot delete: teamId is null or undefined");
      return;
    }

    const confirmDelete = window.confirm('Are you sure you want to delete this team?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`/Teams/${teamId}`);
      fetchTeams(); // Refresh list
    } catch (error) {
      console.error('Error deleting team:', error);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="team-list">
      <h2>Teams</h2>
      <Link to="/teams/create">
        <button>Create Team</button>
      </Link>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {teams.map((team) => (
          <li key={team.teamId} style={{ marginBottom: '15px' }}>
            <strong>ID:</strong> {team.teamId} | <strong>Name:</strong> {team.teamName} | <strong>Manager ID:</strong> {team.userId}
            <div style={{ marginTop: '5px' }}>
              <Link to={`/teams/edit/${team.teamId}`}>
                <button style={{ marginRight: '10px' }}>Edit</button>
              </Link>
              <button onClick={() => deleteTeam(team.teamId)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeamList;
