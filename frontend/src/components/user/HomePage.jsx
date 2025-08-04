import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../common/FooterC';
import Complaint from '../user/Complaint';
import Status from '../user/Status';

const HomePage = () => {
  const navigate = useNavigate();
  const [activeComponent, setActiveComponent] = useState('Complaint');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setUserName(user.name);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div
      style={{
        backgroundColor: '#d3d3d3', // light grey
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Header */}
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand">Welcome, {userName}</span>
          <button className="btn btn-outline-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* Main Section */}
      <div className="container-fluid flex-grow-1 py-4" style={{ flex: 1 }}>
        <div className="row">
          {/* Sidebar Navigation */}
          <div className="col-md-3 mb-4">
            <div className="list-group shadow">
              <button
                className={`list-group-item list-group-item-action ${
                  activeComponent === 'Complaint' ? 'active' : ''
                }`}
                onClick={() => setActiveComponent('Complaint')}
              >
                Register Complaint
              </button>
              <button
                className={`list-group-item list-group-item-action ${
                  activeComponent === 'Status' ? 'active' : ''
                }`}
                onClick={() => setActiveComponent('Status')}
              >
                View Status
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="col-md-9">
            <div
              className="card shadow p-4"
              style={{
                borderRadius: '12px',
                backgroundColor: '#ffffff',
                minHeight: '400px'
              }}
            >
              {activeComponent === 'Complaint' && <Complaint />}
              {activeComponent === 'Status' && <Status />}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
