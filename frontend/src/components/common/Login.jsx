import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Footer from "./FooterC";

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/Login", user);
      alert("Successfully logged in");
      localStorage.setItem("user", JSON.stringify(res.data));
      const { userType } = res.data;
      switch (userType) {
        case "Admin":
          navigate("/AdminHome");
          break;
        case "Ordinary":
          navigate("/HomePage");
          break;
        case "Agent":
          navigate("/AgentHome");
          break;
        default:
          navigate("/Login");
      }
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.message || "Unknown error"));
      navigate("/Login");
    }
  };

  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" className="shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold">🚀 ComplaintCare</Navbar.Brand>
          <ul className="navbar-nav flex-row gap-3">
            <li className="nav-item">
              <Link to="/" className="nav-link text-light">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/signup" className="nav-link text-light">
                Sign Up
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="nav-link text-light">
                Login
              </Link>
            </li>
          </ul>
        </Container>
      </Navbar>

      {/* Login Section */}
      <section className="vh-100 d-flex align-items-center justify-content-center bg-dark bg-gradient">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <div className="card shadow-lg border-0 rounded-4 p-4">
                <div className="card-body text-center">
                  <h3 className="fw-bold mb-4">Welcome Back 👋</h3>
                  <p className="text-muted mb-4">Login to register your complaint</p>
                  <form onSubmit={handleSubmit}>
                    <div className="form-floating mb-3">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email"
                        value={user.email}
                        onChange={handleChange}
                        required
                      />
                      <label>Email</label>
                    </div>
                    <div className="form-floating mb-4">
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Password"
                        value={user.password}
                        onChange={handleChange}
                        required
                      />
                      <label>Password</label>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2">
                      Login
                    </button>
                  </form>
                  <div className="mt-4">
                    <p className="mb-0 text-muted">
                      Don’t have an account?{" "}
                      <Link to="/signup" className="text-primary fw-semibold">
                        Sign Up
                      </Link>
                    </p>
                  </div>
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

export default Login;
