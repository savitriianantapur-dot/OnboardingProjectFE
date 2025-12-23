import React from "react";
import { logout,getToken } from "./auth";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const navigate = useNavigate();
  const user =() =>{

let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: 'http://localhost:8764/user/profile',
  headers: { 
    'Content-Type': 'application/json', 
        'Authorization': 'Bearer '+getToken()

  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  navigate("/user")
})
.catch((error) => {
  console.log(error);
});


  }
  const admin =()=>{

let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: 'http://localhost:8764/admin/dashboard',
  headers: { 
    'Content-Type': 'application/json', 
    'Authorization': 'Bearer '+getToken()
  }
  
};
console.log(config.headers.Authorization);

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  navigate("/admin")
})
.catch((error) => {
    alert("error: It is only for Admin. Users are prohibited...");
  console.log(error);
});

  }
  return (
    <div>
      <h1>Dashboard</h1>
      <button
        onClick={() => {
          logout(navigate);
          //navigate("/login");
        }}
      >
        Logout
      </button><br/><br/>
      <button
        onClick={() => {
          user();
        }}
      >
        User
      </button><br/><br/>
      <button
        onClick={() => {
          admin();
        }}
      >
        Admin
      </button>
    </div>
  );
};

export default Dashboard;
