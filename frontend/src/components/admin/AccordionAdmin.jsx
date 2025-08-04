import React, { useState, useEffect } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import Card from 'react-bootstrap/Card';
import Dropdown from 'react-bootstrap/Dropdown';
import Alert from 'react-bootstrap/Alert';
import Footer from '../common/FooterC';
import axios from 'axios';
import { Container } from 'react-bootstrap';

const AccordionAdmin = () => {
  const [complaintList, setComplaintList] = useState([]);
  const [agentList, setAgentList] = useState([]);

  useEffect(() => {
    const getComplaints = async () => {
      try {
        const response = await axios.get('http://localhost:8000/status');
        setComplaintList(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    const getAgents = async () => {
      try {
        const response = await axios.get('http://localhost:8000/AgentUsers');
        setAgentList(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    getComplaints();
    getAgents();
  }, []);

  const handleSelection = async (agentId, complaintId, status, agentName) => {
    try {
      await axios.get(`http://localhost:8000/AgentUsers/${agentId}`);
      await axios.post('http://localhost:8000/assignedComplaints', {
        agentId,
        complaintId,
        status,
        agentName,
      });

      const updatedComplaintList = complaintList.filter((c) => c._id !== complaintId);
      setComplaintList(updatedComplaintList);
      alert(`Complaint assigned to Agent ${agentName}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', paddingTop: '20px' }}>
        <Container>
          <Accordion alwaysOpen>
            {/* Complaints Section */}
            <Accordion.Item eventKey="0">
              <Accordion.Header>User Complaints</Accordion.Header>
              <Accordion.Body style={{ background: '#eaf1f8', padding: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '60vh',
                    justifyContent: 'flex-end',
                  }}
                >
                  {complaintList.length > 0 ? (
                    <div className="d-flex flex-wrap justify-content-center pb-4">
                      {complaintList.map((complaint, index) => (
                        <Card
                          key={index}
                          className="shadow-sm p-2"
                          style={{ width: '18rem', margin: '10px' }}
                        >
                          <Card.Body>
                            <Card.Title className="fw-bold text-primary">
                              {complaint.name}
                            </Card.Title>
                            <div className="text-muted" style={{ fontSize: '14px' }}>
                              <Card.Text>
                                <b>Address:</b> {complaint.address}
                              </Card.Text>
                              <Card.Text>
                                <b>City:</b> {complaint.city}
                              </Card.Text>
                              <Card.Text>
                                <b>State:</b> {complaint.state}
                              </Card.Text>
                              <Card.Text>
                                <b>Pincode:</b> {complaint.pincode}
                              </Card.Text>
                              <Card.Text>
                                <b>Comment:</b> {complaint.comment}
                              </Card.Text>
                              <Card.Text>
                                <b>Status:</b> {complaint.status}
                              </Card.Text>
                            </div>
                            {complaint.status !== 'completed' && (
                              <Dropdown className="mt-3">
                                <Dropdown.Toggle variant="warning" size="sm">
                                  Assign to Agent
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  {agentList.length > 0 ? (
                                    agentList.map((agent, idx) => (
                                      <Dropdown.Item
                                        key={idx}
                                        onClick={() =>
                                          handleSelection(
                                            agent._id,
                                            complaint._id,
                                            complaint.status,
                                            agent.name
                                          )
                                        }
                                      >
                                        {agent.name}
                                      </Dropdown.Item>
                                    ))
                                  ) : (
                                    <Dropdown.Item disabled>No agents available</Dropdown.Item>
                                  )}
                                </Dropdown.Menu>
                              </Dropdown>
                            )}
                          </Card.Body>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div
                      className="d-flex align-items-end justify-content-center"
                      style={{ minHeight: '60vh' }}
                    >
                      <Alert variant="info" className="mt-3 w-75 text-center">
                        <Alert.Heading>No complaints to show</Alert.Heading>
                      </Alert>
                    </div>
                  )}
                </div>
              </Accordion.Body>
            </Accordion.Item>

            {/* Agents Section */}
            <Accordion.Item eventKey="1">
              <Accordion.Header>Available Agents</Accordion.Header>
              <Accordion.Body style={{ background: '#eaf1f8' }}>
                <div className="d-flex flex-wrap justify-content-start">
                  {agentList.length > 0 ? (
                    agentList.map((agent, index) => (
                      <Card
                        key={index}
                        className="shadow-sm p-3"
                        style={{ width: '20rem', margin: '10px' }}
                      >
                        <Card.Body>
                          <Card.Title className="fw-semibold text-success">{agent.name}</Card.Title>
                          <Card.Text>
                            <b>Email:</b> {agent.email}
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    ))
                  ) : (
                    <Alert variant="info" className="mt-3">
                      <Alert.Heading>No agents to show</Alert.Heading>
                    </Alert>
                  )}
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default AccordionAdmin;
