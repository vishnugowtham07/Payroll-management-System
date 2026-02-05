import axios from "axios";
import { useState, useEffect, useCallback } from "react";
import PayslipModal from "./PayslipModal";
import PayoutStats from "./PayoutStats";
import PayrollForm from "./PayrollForm";
import PayrollHistory from "./PayrollHistory";

function Payroll({ isAdmin = false, selectedUser = null, allowAdd = false }) {
  const [empName, setEmpName] = useState("");
  const [payrolls, setPayrolls] = useState([]);
  const [viewPayslip, setViewPayslip] = useState(null);

  useEffect(() => {
    if (!isAdmin || (isAdmin && !selectedUser)) {

      const loggedInUser = localStorage.getItem("username");
      if (loggedInUser && !isAdmin) {
        setEmpName(loggedInUser);
      }
    }
  }, [isAdmin, selectedUser]);

  const fetchPayrolls = useCallback(async () => {
    try {
      let url = "http://localhost:5000/api/payroll/all";
      const loggedInUser = localStorage.getItem("username");
      const loggedInEmployeeId = localStorage.getItem("employeeId");

      if (isAdmin) {
        if (selectedUser) {
          url += `?username=${selectedUser.username}&employeeId=${selectedUser.employeeId || ""}`;
        }
      } else {
        if (loggedInUser) {
          url += `?username=${loggedInUser}&employeeId=${loggedInEmployeeId || ""}`;
        }
      }

      const res = await axios.get(url);
      setPayrolls(res.data);
    } catch (err) {
      console.error("Error fetching payrolls", err);
    }
  }, [isAdmin, selectedUser]);

  useEffect(() => {
    fetchPayrolls();
  }, [fetchPayrolls]);

  const handleAddPayroll = async (formData) => {
    let targetUser = localStorage.getItem("username");
    if (isAdmin && selectedUser) {
      targetUser = selectedUser.username;
    } else if (isAdmin && formData.empName) {
      // If adding while browsing 'All', use the typed name as the username link
      targetUser = formData.empName;
    }

    try {
      await axios.post("http://localhost:5000/api/payroll/add", {
        ...formData,
        username: targetUser,
        empName: isAdmin && selectedUser ? selectedUser.username : formData.empName,
        employeeId: isAdmin && selectedUser ? selectedUser.employeeId : formData.employeeId,
      });
      fetchPayrolls(); if (isAdmin) setEmpName("");
    } catch (err) {
      alert("Error adding payroll");
      throw err;
    }
  };

  const deletePayroll = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/payroll/delete/${id}`);
      fetchPayrolls();
    } catch (err) {
      alert("Error deleting payroll");
      console.error(err);
    }
  };

  return (
    <div>
      {viewPayslip && (
        <PayslipModal payroll={viewPayslip} onClose={() => setViewPayslip(null)} />
      )}

      <div className="flex justify-between items-center mb-4" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Generative Payroll</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage employee compensation with AI precision</p>
        </div>
      </div>

      {/* Module: Analytics */}
      {(isAdmin && !selectedUser) && <PayoutStats payrolls={payrolls} />}

      {/* Module: Payroll Input */}
      {(isAdmin || allowAdd) && (
        <PayrollForm
          isAdmin={isAdmin}
          selectedUser={selectedUser}
          empName={empName}
          onSubmit={handleAddPayroll}
        />
      )}

      {/* Module: Payroll Records */}
      <PayrollHistory
        payrolls={payrolls}
        isAdmin={isAdmin}
        onViewPayslip={setViewPayslip}
        onDelete={deletePayroll}
      />
    </div>
  );
}

export default Payroll;
