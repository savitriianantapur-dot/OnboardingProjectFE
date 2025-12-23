import React from "react";
import { logout } from "./auth";
//import Login from "./Login";
import { useNavigate } from "react-router-dom";

const UserPage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>User Page</h1>
      <button
        onClick={() => {
          logout(navigate);
         // navigate("/login");
        }}
      >
        Logout
      </button>
      <button
        onClick={() => {
          navigate("/updatepassword")
          //navigate("/login");
        }}
      >
        Update Password
      </button>
    </div>
  );
};

export default UserPage;
