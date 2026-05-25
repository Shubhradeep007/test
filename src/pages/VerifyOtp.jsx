import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const VerifyOtp = () => {
  const navigate = useNavigate();

  const [otpData, setOtpData] = useState({
    identifier: "",
    otp: "",
  });

  const handleChange = (e) => {
    setOtpData({
      ...otpData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/verify-otp/", otpData);

      alert("OTP Verified Successfully");
      console.log(response.data);

      navigate("/login");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("OTP Verification Failed");
    }
  };

  return (
    <div className="container">
      <h2>Verify OTP</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="identifier"
          placeholder="Enter Email"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="otp"
          placeholder="Enter OTP"
          onChange={handleChange}
          required
        />

        <button type="submit">Verify OTP</button>
      </form>
    </div>
  );
};

export default VerifyOtp;