import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import Image1 from '../../Images/image.png';
import Footer from './FooterC';

const Home = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold fs-4">ComplaintCare</Navbar.Brand>
          <ul className="navbar-nav ms-auto d-flex flex-row gap-3">
            <li className="nav-item">
              <Link to="/" className="nav-link text-light">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/signup" className="nav-link text-light">Sign Up</Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="nav-link text-light">Login</Link>
            </li>
          </ul>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <div className="hero-section d-flex align-items-center justify-content-center text-center">
        <Container>
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <img src={Image1} alt="Illustration" className="img-fluid rounded" />
            </div>
            <div className="col-md-6">
              <h1 className="display-5 fw-bold text-dark mb-3">Listen. Act. Improve.</h1>
              <p className="lead text-secondary mb-4">
                Empower your customers with fast, easy, and transparent complaint resolution. Build trust with ComplaintCare.
              </p>
              <Link to="/login">
                <Button variant="success" size="lg" className="px-4 py-2">
                  Register Your Complaint
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
