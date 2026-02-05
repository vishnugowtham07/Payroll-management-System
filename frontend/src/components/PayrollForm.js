import React, { useState, useEffect } from 'react';

function PayrollForm({ onSubmit, isAdmin, selectedUser, empName: initialEmpName }) {
    const [empName, setEmpName] = useState("");
    const [employeeId, setEmployeeId] = useState("");
    const [basic, setBasic] = useState("");
    const [allowance, setAllowance] = useState("");
    const [deduction, setDeduction] = useState("");
    const [tax, setTax] = useState("");
    const [pf, setPf] = useState("");
    const [professionalTax, setProfessionalTax] = useState("");
    const [leaveDeduction, setLeaveDeduction] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (selectedUser) {
            setEmpName(selectedUser.username || "");
            setEmployeeId(selectedUser.employeeId || "");
        } else {
            setEmpName(initialEmpName || "");
            setEmployeeId("");
        }
    }, [initialEmpName, selectedUser]);

    const handleSubmit = async () => {
        if (!empName || !basic) return alert("Please fill in required fields");
        setLoading(true);
        await onSubmit({
            empName,
            employeeId,
            basic: Number(basic),
            allowance: Number(allowance),
            deduction: Number(deduction),
            tax: Number(tax),
            pf: Number(pf),
            professionalTax: Number(professionalTax),
            leaveDeduction: Number(leaveDeduction)
        });
        setLoading(false);
        // Clear form (partially) - keep empName if selectedUser is locked
        setBasic("");
        setAllowance("");
        setDeduction("");
        setTax("");
        setPf("");
        setProfessionalTax("");
        setLeaveDeduction("");
        if (!selectedUser && !initialEmpName) setEmpName("");
    };

    return (
        <div style={{ marginBottom: '2rem', background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                New Payroll Entry
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Employee Name</label>
                    <input
                        className="form-input"
                        placeholder="Enter Name"
                        value={empName}
                        onChange={e => setEmpName(e.target.value)}
                        readOnly={!isAdmin || !!selectedUser}
                        style={(!isAdmin || !!selectedUser) ? { opacity: 0.7, cursor: 'not-allowed', backgroundColor: 'var(--surface-hover)' } : {}}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Employee ID</label>
                    <input
                        className="form-input"
                        placeholder="EMP000"
                        value={employeeId}
                        onChange={e => setEmployeeId(e.target.value)}
                        readOnly={!isAdmin || !!selectedUser}
                        style={(!isAdmin || !!selectedUser) ? { opacity: 0.7, cursor: 'not-allowed', backgroundColor: 'var(--surface-hover)' } : {}}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Basic Salary (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="5000"
                        value={basic}
                        onChange={e => setBasic(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Allowance (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="200"
                        value={allowance}
                        onChange={e => setAllowance(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Tax (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="Income Tax"
                        value={tax}
                        onChange={e => setTax(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Prof. Tax (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="Professional Tax"
                        value={professionalTax}
                        onChange={e => setProfessionalTax(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">PF (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="Provident Fund"
                        value={pf}
                        onChange={e => setPf(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Leave Deduction (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="Leave Deductions"
                        value={leaveDeduction}
                        onChange={e => setLeaveDeduction(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Other Deduction (Rs)</label>
                    <input
                        className="form-input"
                        type="number"
                        placeholder="100"
                        value={deduction}
                        onChange={e => setDeduction(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex" style={{ justifyContent: 'flex-end' }}>
                <button
                    className="btn btn-primary"
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{ width: '200px' }}
                >
                    {loading ? 'Processing...' : '+ Add Record'}
                </button>
            </div>
        </div>
    );
}

export default PayrollForm;
