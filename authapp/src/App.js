import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminPage from "./components/AdminPage";
import UserPage from "./components/UserPage";
import Dashboard from "./components/Dashboard";
//import { getRole } from "./components/auth";
import CreateUser from "./components/CreateUser";
import UpdateUser from "./components/UpdateUser";
import UpdatePassword from "./components/UpdatePassword"
import ViewUser from "./components/ViewUser";
import UploadBulkUser from "./components/UploadBulkUser";

// function ProtectedRoute({ role, children }) {
//   const userRole = getRole();
//   if (!userRole) return <Navigate to="/login" />;
//   if (role && userRole !== role) return <Navigate to="/login" />;
//   return children;
// }

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />

        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
                 <Route
          path="/admin"
          element={
            // <ProtectedRoute role="ADMIN">
              <AdminPage />
            //</ProtectedRoute>
          }
        />
        <Route
          path="/user"
          element={
            //<ProtectedRoute role="USER">
              <UserPage />
            //</ProtectedRoute>
          }
        />
        <Route path="/createuser" element={<CreateUser />} />
        <Route path="/updateuser" element={<UpdateUser />} />
        <Route path="/viewuser" element={<ViewUser />} />
        <Route path="/upload" element={<UploadBulkUser />} />
        <Route path="/updatepassword" element={<UpdatePassword />} />
         <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </Router>
  );
}

export default App;
