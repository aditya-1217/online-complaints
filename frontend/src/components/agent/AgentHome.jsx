import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Navbar,
  Button,
  Container,
  Row,
  Col,
  Card,
  Collapse,
  Alert
} from 'react-bootstrap';
import ChatWindow from '../common/ChatWindow';
import Footer from '../common/FooterC';

const AgentHome = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [toggle, setToggle] = useState({});
  const [agentComplaintList, setAgentComplaintList] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
          const { _id, name } = user;
          setUserName(name);
          const response = await axios.get(`http://localhost:8000/allcomplaints/${_id}`);
          setAgentComplaintList(response.data);
        } else {
          navigate('/');
        }
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, [navigate]);

  const handleStatusChange = async (complaintId) => {
    try {
      await axios.put(`http://localhost:8000/complaint/${complaintId}`, {
        status: 'completed'
      });

      setAgentComplaintList((prev) =>
        prev.map((c) =>
          c.complaintId === complaintId ? { ...c, status: 'completed' } : c
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggle = (complaintId) => {
    setToggle((prev) => ({
      ...prev,
      [complaintId]: !prev[complaintId]
    }));
  };

  const LogOut = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      {/* Top Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand>Agent Dashboard</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text className="me-3">Hi, {userName}</Navbar.Text>
            <Button variant="outline-danger" onClick={LogOut}>Logout</Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container fluid className="py-4">
        <Row>
          {/* Sidebar (optional for filtering/future use) */}
          <Col md={3} className="mb-4">
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>Welcome Agent</Card.Title>
                <Card.Text>You can view and manage all complaints assigned to you.</Card.Text>
                <Button variant="danger" onClick={LogOut}>Log out</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Complaints Grid */}
          <Col md={9}>
            <Row>
              {agentComplaintList && agentComplaintList.length > 0 ? (
                agentComplaintList.map((complaint, index) => {
                  if (!complaint || !complaint.complaintId) return null;
                  const open = toggle[complaint.complaintId] || false;

                  return (
                    <Col md={6} lg={6} key={index} className="mb-4">
                      <Card className="shadow-sm">
                        <Card.Body>
                          <Card.Title><b>{complaint.name}</b></Card.Title>
                          <Card.Text><b>Address:</b> {complaint.address}</Card.Text>
                          <Card.Text><b>City:</b> {complaint.city}, {complaint.state}</Card.Text>
                          <Card.Text><b>Pincode:</b> {complaint.pincode}</Card.Text>
                          <Card.Text><b>Comment:</b> {complaint.comment}</Card.Text>
                          <Card.Text><b>Status:</b> <span className={complaint.status === 'completed' ? 'text-success' : 'text-warning'}>{complaint.status}</span></Card.Text>

                          {complaint.status !== 'completed' && (
                            <Button variant="success" onClick={() => handleStatusChange(complaint.complaintId)}>
                              Mark as Completed
                            </Button>
                          )}

                          <Button
                            variant="info"
                            className="ms-2"
                            onClick={() => handleToggle(complaint.complaintId)}
                            aria-controls={`chat-${complaint.complaintId}`}
                            aria-expanded={open}
                          >
                            {open ? 'Hide Chat' : 'Message'}
                          </Button>

                          <Collapse in={open}>
                            <div id={`chat-${complaint.complaintId}`} className="mt-3">
                              <ChatWindow complaintId={complaint.complaintId} name={userName} />
                            </div>
                          </Collapse>
                        </Card.Body>
                      </Card>
                    </Col>
                  );
                })
              ) : (
                <Col>
                  <Alert variant="info">No complaints assigned yet.</Alert>
                </Col>
              )}
            </Row>
          </Col>
        </Row>
      </Container>

      <Footer />
    </div>
  );
};

export default AgentHome;
