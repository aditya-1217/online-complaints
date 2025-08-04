import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';
import { Button } from 'react-bootstrap';
import ChatWindow from '../common/ChatWindow';
import Collapse from 'react-bootstrap/Collapse';

const Status = () => {
  const [toggle, setToggle] = useState({});
  const [statusCompliants, setStatusCompliants] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return;

    axios.get(`http://localhost:8000/status/${user._id}`)
      .then((res) => setStatusCompliants(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleToggle = (complaintId) => {
    setToggle((prevState) => ({
      ...prevState,
      [complaintId]: !prevState[complaintId],
    }));
  };

  return (
    <div className="container py-4 d-flex flex-wrap justify-content-center">
      {statusCompliants.length > 0 ? (
        statusCompliants.map((complaint, index) => {
          const open = toggle[complaint._id] || false;

          return (
            <Card
              key={index}
              className="m-3 shadow rounded"
              style={{ width: '22rem', backgroundColor: '#ffffff' }}
            >
              <Card.Body>
                <Card.Title className="fw-bold">Name: {complaint.name}</Card.Title>
                <Card.Text><strong>Address:</strong> {complaint.address}</Card.Text>
                <Card.Text><strong>City:</strong> {complaint.city}</Card.Text>
                <Card.Text><strong>State:</strong> {complaint.state}</Card.Text>
                <Card.Text><strong>Pincode:</strong> {complaint.pincode}</Card.Text>
                <Card.Text><strong>Comment:</strong> {complaint.comment}</Card.Text>
                <Card.Text><strong>Status:</strong> {complaint.status}</Card.Text>

                <Button
                  className="mb-2"
                  variant="primary"
                  onClick={() => handleToggle(complaint._id)}
                  aria-controls={`collapse-${complaint._id}`}
                  aria-expanded={open}
                >
                  {open ? 'Hide Messages' : 'Message'}
                </Button>

                <Collapse in={open}>
                  <div id={`collapse-${complaint._id}`} className="mt-2">
                    <Card body style={{ backgroundColor: '#f9f9f9' }}>
                      <ChatWindow
                        key={complaint.complaintId}
                        complaintId={complaint._id}
                        name={complaint.name}
                      />
                    </Card>
                  </div>
                </Collapse>
              </Card.Body>
            </Card>
          );
        })
      ) : (
        <Alert variant="info" className="mt-4 w-100 text-center">
          <Alert.Heading>No complaints to show</Alert.Heading>
        </Alert>
      )}
    </div>
  );
};

export default Status;
