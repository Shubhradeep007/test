import React, { useState } from "react";
import API from "../services/api";

const Login = () => {
  const [loginData, setLoginData] = useState({
    identifier: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/login/", loginData);

      alert("Login Successful");

      console.log(response.data);

      localStorage.setItem(
        "token",
        response.data.access
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Login Failed");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="identifier"
          placeholder="Enter Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;