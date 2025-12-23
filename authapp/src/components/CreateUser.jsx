import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const CreateUser = () => {

const [form, setForm] = useState({ username: "", password: "", role: "USER" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

let data = JSON.stringify({
  "username": form.username,
  "password": form.password,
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
  alert("User created successful!");
       navigate("/admin");
})
.catch((error) => {
  alert("User creation failed!");
  console.log(error);
});

  };

  return (
    <div>
      <h1>Create User</h1>
      
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <select name="role" onChange={handleChange}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>

      
    </div>
  );
};

export default CreateUser;
