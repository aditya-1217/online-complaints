import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Table,
  Button,
  Alert,
  Collapse,
  Form,
  Card
} from 'react-bootstrap';
import axios from 'axios';
import Footer from '../common/FooterC';

const UserInfo = () => {
  const navigate = useNavigate();
  const [ordinaryList, setOrdinaryList] = useState([]);
  const [toggle, setToggle] = useState({});
  const [updateUser, setUpdateUser] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    const getOrdinaryRecords = async () => {
      try {
        const response = await axios.get('http://localhost:8000/OrdinaryUsers');
        setOrdinaryList(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    getOrdinaryRecords();
  }, [navigate]);

  const handleChange = (e) => {
    setUpdateUser({ ...updateUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (user_id) => {
    if (!updateUser.name && !updateUser.email && !updateUser.phone) {
      alert('Please fill at least one field to update.');
      return;
    }

    const confirmUpdate = window.confirm('Are you sure you want to update the user?');
    if (!confirmUpdate) return;

    try {
      await axios.put(`http://localhost:8000/user/${user_id}`, updateUser);
      alert('User updated successfully');
      setUpdateUser({ name: '', email: '', phone: '' });
    } catch (err) {
      console.log(err);
    }
  };

  const deleteUser = async (userId) => {
    const confirmed = window.confirm('Are you sure you want to delete the user?');
    if (!confirmed) return;

    try {
      await axios.delete(`http://localhost:8000/OrdinaryUsers/${userId}`);
      setOrdinaryList(ordinaryList.filter((user) => user._id !== userId));
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggle = (userId) => {
    setToggle((prev) => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  return (
    <>
      <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', paddingTop: '30px' }}>
        <Container>
          <h3 className="mb-4">Manage Users</h3>
          {ordinaryList.length > 0 ? (
            <Table responsive bordered hover className="bg-white shadow-sm rounded">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th style={{ width: '260px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {ordinaryList.map((user) => {
                  const open = toggle[user._id] || false;

                  return (
                    <React.Fragment key={user._id}>
                      <tr>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="warning"
                            className="me-2"
                            onClick={() => handleToggle(user._id)}
                            aria-controls={`collapse-${user._id}`}
                            aria-expanded={open}
                          >
                            {open ? 'Cancel' : 'Update'}
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => deleteUser(user._id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan="4" className="p-0 border-0">
                          <Collapse in={open}>
                            <div id={`collapse-${user._id}`} className="p-3">
                              <Card className="p-3 shadow-sm">
                                <h5 className="mb-3">Update User Info</h5>
                                <Form
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSubmit(user._id);
                                  }}
                                >
                                  <Form.Group className="mb-3">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                      type="text"
                                      name="name"
                                      value={updateUser.name}
                                      onChange={handleChange}
                                      placeholder="Enter full name"
                                    />
                                  </Form.Group>
                                  <Form.Group className="mb-3">
                                    <Form.Label>Email Address</Form.Label>
                                    <Form.Control
                                      type="email"
                                      name="email"
                                      value={updateUser.email}
                                      onChange={handleChange}
                                      placeholder="Enter email"
                                    />
                                  </Form.Group>
                                  <Form.Group className="mb-3">
                                    <Form.Label>Phone Number</Form.Label>
                                    <Form.Control
                                      type="tel"
                                      name="phone"
                                      value={updateUser.phone}
                                      onChange={handleChange}
                                      placeholder="Enter phone number"
                                    />
                                  </Form.Group>
                                  <Button variant="success" type="submit">
                                    Save Changes
                                  </Button>
                                </Form>
                              </Card>
                            </div>
                          </Collapse>
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </Table>
          ) : (
            <Alert variant="info">
              <Alert.Heading>No Users Available</Alert.Heading>
              <p>No user records found in the system.</p>
            </Alert>
          )}
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default UserInfo;
