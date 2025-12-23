import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import  "../css/Register.css";
import PasswordInput from "./PasswordInput"; 

const Register = () => {
  const [form, setForm] = useState({ username: "", password: "", email: "", role: "USER" });
  const navigate = useNavigate();

  //const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
   
let data = JSON.stringify({
  "username": form.username,
  "password": form.password,
  "email":form.email,
  "roles": form.role
});

let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: 'http://localhost:8764/api/register',
  headers: { 
    'Content-Type': 'application/json', 
  },
  data : data
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  alert("Registration successful!");
       navigate("/login");
})
.catch((error) => {
  alert("Registration failed!");
  console.log(error);
});

  };

  return (
    <div className="form">
      <h2>Register</h2>
      <form className="form-row" onSubmit={handleSubmit}>
         {/* Username */}
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={(e) => handleChange("username", e.target.value)}
          required
        />
        <br /><br />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          required
        />
        <br /><br />

        {/* Password */}
        <PasswordInput
          placeholder="Password"
          value={form.password}
          onChange={(value) => handleChange("password", value)}
        />
        <br />

        {/* Role */}
        <select
          name="role"
          value={form.role}
          onChange={(e) => handleChange("role", e.target.value)}
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        <br /><br />

        <button type="submit" className="btn">Register</button>
        <br /><br />

        <span><b>Account already exists </b></span>
        <Link to="/login">Login</Link>
      </form>
    </div>
  );
};

export default Register;
