import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { Link } from 'react-router-dom';

const TeamList = () => {
  const [teams, setTeams] = useState([]);

  const fetchTeams = async () => {
    try {
      const response = await axios.get('/Teams');
      const validTeams = response.data.filter((team) => team?.teamId);
      setTeams(validTeams);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  };

  const deleteTeam = async (teamId) => {
    if (!teamId) return;
    const confirmDelete = window.confirm('Are you sure you want to delete this team?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`/Teams/${teamId}`);
      fetchTeams();
    } catch (error) {
      console.error('Error deleting team:', error);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Teams</h2>
        <Link to="/teams/create">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
            + Create Team
          </button>
        </Link>
      </div>

      {teams.length === 0 ? (
        <p className="text-gray-600">No teams found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <div
              key={team.teamId}
              className="bg-white shadow-md border border-gray-200 rounded-xl p-5 transition hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{team.teamName}</h3>
              <p className="text-gray-600"><strong>Team ID:</strong> {team.teamId}</p>
              <p className="text-gray-600"><strong>Manager ID:</strong> {team.userId}</p>

              <div className="mt-4 flex gap-3">
                <Link to={`/teams/edit/${team.teamId}`}>
                  <button className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md transition">
                    Edit
                  </button>
                </Link>
                <button
                  onClick={() => deleteTeam(team.teamId)}
                  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeamList;
