import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Nav } from 'react-bootstrap';

import UserInfo from './UserInfo';
import AccordionAdmin from './AccordionAdmin';
import AgentInfo from './AgentInfo';
import Footer from '../common/FooterC'; // Optional, remove if not used

const AdminHome = () => {
  const navigate = useNavigate();
  const [activeComponent, setActiveComponent] = useState('dashboard');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const getData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
          setUserName(user.name);
        } else {
          navigate('/');
        }
      } catch (error) {
        console.log(error);
      }
    };
    getData();
  }, [navigate]);

  const LogOut = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div
      style={{
        backgroundColor: '#f4f6f8',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Navbar */}
      <div className="bg-dark text-white p-3 d-flex justify-content-between align-items-center shadow">
        <h5 className="m-0">Admin Panel - Welcome, {userName}</h5>
        <Button variant="outline-light" onClick={LogOut}>
          Logout
        </Button>
      </div>

      {/* Main Layout */}
      <Container fluid className="flex-grow-1 mt-3">
        <Row style={{ minHeight: 'calc(100vh - 110px)' }}>
          {/* Sidebar */}
          <Col md={3} className="mb-3">
            <div className="bg-white rounded shadow-sm p-3 h-100">
              <h6 className="mb-3">Navigation</h6>
              <Nav className="flex-column">
                <Nav.Link
                  onClick={() => setActiveComponent('dashboard')}
                  className={activeComponent === 'dashboard' ? 'fw-bold text-primary' : 'text-dark'}
                >
                  Dashboard
                </Nav.Link>
                <Nav.Link
                  onClick={() => setActiveComponent('UserInfo')}
                  className={activeComponent === 'UserInfo' ? 'fw-bold text-primary' : 'text-dark'}
                >
                  Users
                </Nav.Link>
                <Nav.Link
                  onClick={() => setActiveComponent('Agent')}
                  className={activeComponent === 'Agent' ? 'fw-bold text-primary' : 'text-dark'}
                >
                  Agents
                </Nav.Link>
              </Nav>
            </div>
          </Col>

          {/* Content Area */}
          <Col md={9} className="d-flex flex-column">
            <div
              className="bg-white p-4 rounded shadow-sm flex-grow-1 d-flex flex-column justify-content-between"
              style={{ minHeight: '100%' }}
            >
              <div style={{ flex: '1 0 auto' }}>
                {activeComponent === 'dashboard' && <AccordionAdmin />}
                {activeComponent === 'UserInfo' && <UserInfo />}
                {activeComponent === 'Agent' && <AgentInfo />}
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Optional Sticky Footer */}
      <Footer />
    </div>
  );
};

export default AdminHome;
