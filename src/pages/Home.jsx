// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div>
    <h1>Welcome to the Office Schedule App</h1>
    <p>Please log in as Manager or Employee to continue.</p>

    <Link to="/login">
      <button style={{ marginRight: '10px' }}>Login</button>
    </Link>

    <Link to="/register">
      <button>Register</button>
    </Link>
  </div>
);

export default Home;
