import React from 'react';

function PayrollHistory({ payrolls, isAdmin, onViewPayslip, onDelete }) {
    return (
        <div>
            <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                {isAdmin ? "Active Payroll Records" : "My Payslip History"}
            </h4>
            <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', background: 'var(--surface-color)' }}>
                <table style={{ width: '100%' }}>
                    <thead style={{ background: 'var(--surface-hover)' }}>
                        <tr>
                            <th>Emp ID</th>
                            <th>Employee</th>
                            <th>Basic</th>
                            <th>Additions</th>
                            <th>Deductions</th>
                            <th>Net Salary</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payrolls.length === 0 ? (
                            <tr>
                                <td colSpan={7} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            payrolls.map((payroll) => {
                                const totalDeductions = (payroll.deduction || 0) + (payroll.tax || 0) + (payroll.pf || 0) + (payroll.leaveDeduction || 0) + (payroll.professionalTax || 0);
                                return (
                                    <tr key={payroll._id}>
                                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>{payroll.employeeId || "-"}</td>
                                        <td style={{ fontWeight: '500' }}>
                                            {payroll.empName}
                                            <div style={{ fontSize: '0.8em', color: 'var(--text-secondary)' }}>{new Date(payroll.paymentDate).toLocaleDateString()}</div>
                                        </td>
                                        <td style={{ color: 'var(--text-secondary)' }}>Rs {payroll.basic.toLocaleString()}</td>
                                        <td style={{ color: 'var(--success-color)' }}>+ Rs {payroll.allowance.toLocaleString()}</td>
                                        <td style={{ color: 'var(--error-color)' }}>- Rs {totalDeductions.toLocaleString()}</td>
                                        <td style={{ fontWeight: '600', color: 'var(--primary-color)', fontSize: '1.1rem' }}>
                                            Rs {payroll.totalSalary.toLocaleString()}
                                        </td>
                                        <td style={{ textAlign: 'right', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                className="btn"
                                                style={{ background: 'var(--secondary-color)', color: 'white', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                                                onClick={() => onViewPayslip(payroll)}
                                            >
                                                Payslip
                                            </button>
                                            {isAdmin && (
                                                <button
                                                    className="btn btn-danger"
                                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                                                    onClick={() => onDelete(payroll._id)}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default PayrollHistory;
