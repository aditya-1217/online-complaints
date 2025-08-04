import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Dropdown from 'react-bootstrap/Dropdown';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Footer from './FooterC';

const SignUp = () => {
  const [title, setTitle] = useState("Select User");
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    userType: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleTitle = (selected) => {
    setTitle(selected);
    setUser({ ...user, userType: selected });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title === "Select User") {
      alert("Please select a valid user type.");
      return;
    }

    const updatedUser = { ...user, userType: title };

    try {
      await axios.post("http://localhost:8000/SignUp", updatedUser);
      alert("Registration successful!");

      // Reset form
      setUser({
        name: "",
        email: "",
        password: "",
        phone: "",
        userType: ""
      });
      setTitle("Select User");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>ComplaintCare</Navbar.Brand>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to='/' className="nav-link text-light">Home</Link>
            </li>
            <li className="nav-item">
              <Link to='/signup' className="nav-link text-light">SignUp</Link>
            </li>
            <li className="nav-item">
              <Link to='/login' className="nav-link text-light">Login</Link>
            </li>
          </ul>
        </Container>
      </Navbar>

      <section className="vh-100 gradient-custom">
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-12 col-md-8 col-lg-6 col-xl-5">
              <div className="card bg-light text-dark shadow p-4">
                <div className="card-body text-center">
                  <h2 className="fw-bold mb-3">Create Your Account 🔐</h2>
                  <p className="mb-4">Register to file your complaints with ease</p>

                  <form onSubmit={handleSubmit}>
                    <div className="form-outline mb-3">
                      <input
                        type="text"
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Full Name"
                        required
                      />
                    </div>

                    <div className="form-outline mb-3">
                      <input
                        type="email"
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Email address"
                        required
                      />
                    </div>

                    <div className="form-outline mb-3">
                      <input
                        type="password"
                        name="password"
                        value={user.password}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Password"
                        required
                      />
                    </div>

                    <div className="form-outline mb-3">
                      <input
                        type="text"
                        name="phone"
                        value={user.phone}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Mobile Number"
                        pattern="\d{10}"
                        required
                      />
                    </div>

                    <div className="form-outline mb-4 text-start">
                      <label className="form-label mb-1">Select User Type</label>
                      <Dropdown>
                        <Dropdown.Toggle variant="secondary" className="w-100">
                          {title}
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleTitle("Ordinary")}>Ordinary</Dropdown.Item>
                          <Dropdown.Item onClick={() => handleTitle("Admin")}>Admin</Dropdown.Item>
                          <Dropdown.Item onClick={() => handleTitle("Agent")}>Agent</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">Register</button>
                  </form>

                  <p className="mt-3 mb-0">
                    Already have an account? <Link to="/Login">Login</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default SignUp;
