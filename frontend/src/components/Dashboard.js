import Payroll from "./Payroll";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import EmployeeList from "./EmployeeList";

import logo from "../logo.png";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users");
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/user/${userId}`);
      fetchUsers();
      if (selectedUser && selectedUser._id === userId) {
        setSelectedUser(null);
      }
      setRefreshKey(prev => prev + 1);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      console.error("Delete user error:", errorMsg);
      alert(`Error deleting user: ${errorMsg}`);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        background: 'rgba(30, 41, 59, 0.7)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--glass-border)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img src={logo} alt="Pay Roll Logo" style={{ width: '40px', height: '40px', borderRadius: '8px' }} />
          <h1 style={{ fontSize: '1.25rem' }}>Pay Roll System <span style={{ fontSize: '0.8em', opacity: 0.7 }}>| Admin</span></h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" className="btn" style={{
            padding: '0.5rem 1rem',
            background: 'rgba(239, 68, 68, 0.1)',
            color: 'var(--error-color)',
            fontSize: '0.8rem'
          }}>Logout</Link>
        </div>
      </header>

      <main className="container" style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>

        {/* Module: Employee Management */}
        <EmployeeList
          users={users}
          selectedUser={selectedUser}
          onSelectUser={setSelectedUser}
          onDeleteUser={handleDeleteUser}
        />
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>
            {selectedUser ? `Payroll for ${selectedUser.username}` : "All Payroll Records"}
          </h2>
          {/* Main Orchestrator for Payroll Modules */}
          <Payroll key={refreshKey} isAdmin={true} selectedUser={selectedUser} />
        </div>
      </main>
    </div>
  );
}
export default Dashboard;