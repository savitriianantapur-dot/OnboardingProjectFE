import React, { useState } from 'react'
import axios from "axios";
import { useNavigate,useLocation  } from "react-router-dom";
import { getToken } from "./auth";
import { logout } from "./auth";

const UpdateUser = () => {
const navigate = useNavigate();
const location = useLocation();
  const { user } = location.state || {};
  console.log("Received user data:", user);
  const [form, setForm] = useState({ username: ""});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit =(e) =>{
    e.preventDefault();
//let data = '{\r\n   "username":form.username \r\n}\r\n';
let data = JSON.stringify({ username: form.username });

console.log("username: form.username : ",form.username);

let config = {
  method: 'patch',
  maxBodyLength: Infinity,
  url: 'http://localhost:8764/admin/updateById/'+user.id,
  headers: {'Authorization': 'Bearer '+getToken(),
    'Content-Type': 'application/json'
   },
  data : data
};
console.log("user.id : ",user.id);
console.log('Authorization : ', 'Bearer '+getToken());


axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  alert("updated successful");
  navigate("/viewuser")
})
.catch((error) => {
  console.log(error);
  alert(error);
});

  }

  return (
   <div>
      <h2>Update User</h2>
      {user ? ( <>
        <form onSubmit={handleSubmit}>
          <label>ID:</label>
          <input type="text" value={user.id} readOnly /><br /><br />

          <label>Username:</label>
          <input type="text" name="username"  defaultValue={user.username} onChange={handleChange} /><br /><br />

          <label>Role:</label>
          <input type="text" defaultValue={user.role} readOnly /><br /><br />

          <button type="submit">Update</button>
        </form>
        <button 
              onClick={() => {
                        navigate("/viewuser");
                      }}>BACK</button>
              <button
                      onClick={() => {
                        logout(navigate);
                        //navigate("/login");
                      }}
                    >
                      Logout
                    </button> </>
      ) : (
        <p>No user data received</p>
      )}
    </div>
  )
}

export default UpdateUser
