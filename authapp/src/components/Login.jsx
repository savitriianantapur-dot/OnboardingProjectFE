import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setToken,setEmail,removeEmail} from "./auth";
import  "../css/Login.css";
import PasswordInput from "./PasswordInput";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  //const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmail(form.email);
    console.log(form.email);
    
    try {
      const response = await axios.post("http://localhost:8764/api/login", form);
      const { token, role } = response.data;
      console.log("response.data",response.data);
      
      setToken(token);
      //setRole(role);
      console.log("token is :",token);
     // console.log("role is :",role);
      navigate("/dashboard");

      // if (role === "ADMIN") navigate("/admin");
      // else navigate("/user");
    } catch (err) {
      removeEmail();
      alert("Login failed!");
      console.error(err);
    }
  };

  return (
    <div className="form">
      <h2>Login</h2>
      <form className="form-now" onSubmit={handleSubmit}>
       {/* <input type="text" name="email" placeholder="email" onChange={handleChange} required /><br/><br/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br/><br/> */}
        
        {/* Email Field */}
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          required
        />

        {/* Password Field using Reusable Component */}
        <PasswordInput
          placeholder="Password"
          value={form.password}
          onChange={(value) => handleChange("password", value)}
          className="input-field" 
        />
        <button type="submit" className="btn">Login</button>
      </form>
    </div>
  );
};

export default Login;
