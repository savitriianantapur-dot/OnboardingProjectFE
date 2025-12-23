import React from "react";
import { logout } from "./auth";
import { useNavigate } from "react-router-dom";

const AdminPage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Admin Page</h1>
      <button
        onClick={() => {
          logout(navigate);
          //navigate("/login");
        }}
      >
        Logout
      </button>
      <br />
      <br />
      <button
        onClick={() => {
          logout();
          navigate("/createuser");
        }}
      >
        Create User
      </button><button
        onClick={() => {
          
          navigate("/viewuser");
        }}
      >
        View Users
      </button><button
        onClick={() => {
          
          navigate("/upload");
        }}
      >
        Upload Bulk Users
      </button>
    </div>
  );
};

export default AdminPage;
