import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1 style={{ fontSize: '48px' }}>Welcome to Simple HealthCare  :)</h1>
      <p style={{ fontSize: '20px', marginBottom: '30px' }}>
        Book your doctor appointments quickly with us
      </p>
      <Link to="/doctors">
        <button className="btn-primary" style={{ fontSize: '20px', padding: '15px 30px' }}>
          Find a Doctor
        </button>
      </Link>
    </div>
  );
};

export default Home;