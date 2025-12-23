import React, { useState, useEffect } from 'react'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getToken } from "./auth";
import { logout } from "./auth";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";



const ViewUser = () => {
  const [user, setUser] = useState([]);
  const navigate = useNavigate();
  useEffect (() =>{
    fetchUser();
  },[]);
const fetchUser =() =>{
let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: 'http://localhost:8764/admin/getAllUser',
  headers: { 
    'Authorization': 'Bearer '+getToken()
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  setUser(response.data)
  
})
.catch((error) => {
  console.log(error);
});


   }
   const deleteUser =(id) =>{
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    let config = {
      method: "delete",
      url: "http://localhost:8764/admin/deleteById/" + id,
      headers: {
        Authorization: "Bearer " + getToken(),
      },
    };

    axios
      .request(config)
      .then(() => {
        alert("User deleted successfully!");
        fetchUser();
      })
      .catch((error) => {
        console.log("Error deleting user:", error);
        alert("Failed to delete user!");
      });

   }
   console.log("Setted data : ",user);

   const handleDownloadExcel = () => {
    if (user.length === 0) {
      alert("No data available to download!");
      return;
    }

    // Convert JSON to worksheet
    const worksheet = XLSX.utils.json_to_sheet(user);

    // Create a new workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

    // Generate Excel file buffer
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    // Create blob and trigger download
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, "UserList.xlsx");
  };
  const handleDownloadPDF = () => {
    if (user.length === 0) {
      alert("No data available to download!");
      return;
    }

    const doc = new jsPDF();

    // Title
    doc.setFontSize(16);
    doc.text("User List", 14, 15);

    // Prepare table data
    const tableColumn = ["ID", "Username", "Role"];
    const tableRows = user.map((u) => [u.id, u.username, u.role]);

    // Add table to PDF
    autoTable(doc,{
      head: [tableColumn],
      body: tableRows,
      startY: 25,
    });

    // Save PDF
    doc.save("UserList.pdf");
  };
  return (
    <div>
      <h1>User Table</h1>
      <button 
      onClick={() => {
                navigate("/admin");
              }}>BACK</button>
      <button
              onClick={() => {
                logout(navigate);
                //navigate("/login");
              }}
            >
              Logout
            </button>
            <button onClick={handleDownloadExcel}>Download as excel</button>
                        <button onClick={handleDownloadPDF}>Download as PDF</button>


      <table border="1" cellPadding="10">
        <thead>
        <tr>
          <th>Id</th>
          <th>UserName</th>
          <th>Role</th>
          <th>action</th>
        </tr>
        </thead>
        <tbody>
          {
            user.map (d =>(
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.username}</td>
                <td>{d.role}</td>
                <td><button
                onClick={() => {
                          
                          navigate("/updateuser", { state: { user: d } });
                        }}>update</button>
                <button
                onClick={() => deleteUser(d.id)}>delete</button></td>
              </tr>
            ))
          }
        </tbody>

      </table>


    </div>
  )
}

export default ViewUser
