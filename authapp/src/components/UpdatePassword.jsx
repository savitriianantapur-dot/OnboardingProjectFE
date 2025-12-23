import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getEmail, getToken } from "./auth";
import PasswordInput from "./PasswordInput"; 
const UpdatePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleReset = async () => {
    setMessage("");

    if (!password || !confirmPassword) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const config = {
        method: "patch",
        url: "http://localhost:8764/user/updatepassword",
        headers: {
          email: getEmail(),
          password: password,
          Authorization: 'Bearer '+getToken()
        },
      };

      const response = await axios.request(config);
      console.log(response.data);

      alert("Password updated successfully!");
      navigate("/user")
    } catch (error) {
      console.error(error);
      setMessage("Failed to update password.");
    }
  };

  return (
    <div>
      <h2>Update Password</h2>

      <PasswordInput
        label="New Password"
        value={password}
        onChange={setPassword}
      />

      <PasswordInput
        label="Confirm Password"
        value={confirmPassword}
        onChange={setConfirmPassword}
      />

      {message && <p>{message}</p>}

      <button onClick={handleReset}>Reset Password</button>
      <button onClick={() => navigate("/user")} style={{ marginLeft: "10px" }}>
        Back
      </button>
    </div>
  );
};

export default UpdatePassword;
