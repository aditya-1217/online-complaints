import axios from 'axios';
import React, { useState } from 'react';

const Complaint = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [userComplaint, setUserComplaint] = useState({
    userId: user._id,
    name: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    status: 'pending',
    comment: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserComplaint({ ...userComplaint, [name]: value });
  };

  const handleClear = () => {
    setUserComplaint({
      userId: user._id,
      name: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      status: 'pending',
      comment: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:8000/Complaint/${user._id}`, userComplaint);
      alert('Your Complaint has been sent!');
      handleClear();
    } catch (err) {
      console.error(err);
      alert('Something went wrong!');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <form
        onSubmit={handleSubmit}
        className="row g-3 p-4 shadow-lg rounded"
        style={{
          backgroundColor: '#ffffff',
          maxWidth: '800px',
          width: '100%'
        }}
      >
        <h4 className="text-center mb-4 text-dark fw-bold">Complaint Registration Form</h4>

        <div className="col-md-6">
          <label htmlFor="name" className="form-label">Name</label>
          <input name="name" onChange={handleChange} value={userComplaint.name} type="text" className="form-control" id="name" required />
        </div>

        <div className="col-md-6">
          <label htmlFor="address" className="form-label">Address</label>
          <input name="address" onChange={handleChange} value={userComplaint.address} type="text" className="form-control" id="address" required />
        </div>

        <div className="col-md-6">
          <label htmlFor="city" className="form-label">City</label>
          <input name="city" onChange={handleChange} value={userComplaint.city} type="text" className="form-control" id="city" required />
        </div>

        <div className="col-md-6">
          <label htmlFor="state" className="form-label">State</label>
          <input name="state" onChange={handleChange} value={userComplaint.state} type="text" className="form-control" id="state" required />
        </div>

        <div className="col-md-6">
          <label htmlFor="pincode" className="form-label">Pincode</label>
          <input name="pincode" onChange={handleChange} value={userComplaint.pincode} type="text" className="form-control" id="pincode" required />
        </div>

        {/* Optional: Status Input */}
        {/* <div className="col-md-6">
          <label htmlFor="status" className="form-label">Status</label>
          <input name="status" onChange={handleChange} value={userComplaint.status} type="text" className="form-control" id="status" required />
        </div> */}

        <div className="col-12">
          <label htmlFor="comment" className="form-label">Description</label>
          <textarea
            name="comment"
            onChange={handleChange}
            value={userComplaint.comment}
            className="form-control"
            rows="4"
            required
            placeholder="Describe your issue clearly..."
          ></textarea>
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-success px-4 mt-3">Register</button>
        </div>
      </form>
    </div>
  );
};

export default Complaint;
