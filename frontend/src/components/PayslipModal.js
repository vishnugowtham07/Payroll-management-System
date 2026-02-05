import React from 'react';

function PayslipModal({ payroll, onClose }) {
    if (!payroll) return null;

    const printPayslip = () => {
        window.print();
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <div className="payslip-container" style={{
                backgroundColor: 'white',
                color: 'black',
                padding: '2rem',
                borderRadius: '8px',
                width: '800px',
                maxWidth: '90%',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative'
            }}>
                <button
                    onClick={onClose}
                    className="no-print"
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'transparent',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: '#666'
                    }}>&times;</button>

                <div id="printable-payslip">
                    <header style={{ textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '1rem', marginBottom: '2rem' }}>
                        <h1 style={{ margin: 0, fontSize: '2rem', textTransform: 'uppercase' }}>Payslip</h1>
                        <p style={{ margin: '0.5rem 0 0', color: '#666' }}>Pay Roll System</p>
                    </header>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <div>
                            <strong>Employee Name:</strong>
                            <div style={{ fontSize: '1.2rem' }}>{payroll.empName}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <strong>Payslip ID:</strong>
                            <div>{payroll._id.slice(-6).toUpperCase()}</div>
                        </div>
                    </div>
                    {payroll.employeeId && (
                        <div style={{ marginBottom: '1rem', marginTop: '-1rem' }}>
                            <strong>Employee ID: </strong> {payroll.employeeId}
                        </div>
                    )}

                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>Earnings</th>
                                <th style={{ textAlign: 'right', padding: '1rem' }}>Amount</th>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>Deductions</th>
                                <th style={{ textAlign: 'right', padding: '1rem' }}>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Basic Salary</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.basic.toLocaleString()}</td>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Tax</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.tax ? payroll.tax.toLocaleString() : '0'}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Allowance</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.allowance.toLocaleString()}</td>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Professional Tax</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.professionalTax ? payroll.professionalTax.toLocaleString() : '0'}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}></td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}></td>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>PF</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.pf ? payroll.pf.toLocaleString() : '0'}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}></td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}></td>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Leave Deduction</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.leaveDeduction ? payroll.leaveDeduction.toLocaleString() : '0'}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}></td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}></td>
                                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Other Deductions</td>
                                <td style={{ textAlign: 'right', padding: '0.8rem 1rem', borderBottom: '1px solid #eee' }}>Rs {payroll.deduction ? payroll.deduction.toLocaleString() : '0'}</td>
                            </tr>
                            <tr style={{ background: '#fafafa', fontWeight: 'bold' }}>
                                <td style={{ padding: '1rem', borderTop: '2px solid #ddd' }}>Total Earnings</td>
                                <td style={{ textAlign: 'right', padding: '1rem', borderTop: '2px solid #ddd' }}>Rs {(payroll.basic + payroll.allowance).toLocaleString()}</td>
                                <td style={{ padding: '1rem', borderTop: '2px solid #ddd' }}>Total Deductions</td>
                                <td style={{ textAlign: 'right', padding: '1rem', borderTop: '2px solid #ddd' }}>Rs {((payroll.tax || 0) + (payroll.professionalTax || 0) + (payroll.pf || 0) + (payroll.leaveDeduction || 0) + (payroll.deduction || 0)).toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem', borderTop: '2px solid #333', paddingTop: '1rem' }}>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1rem', color: '#666', marginBottom: '0.5rem' }}>Net Salary Payable</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>Rs {payroll.totalSalary.toLocaleString()}</div>
                        </div>
                    </div>

                    <div style={{ marginTop: '4rem', fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
                        This is a computer-generated document and does not require a signature.
                    </div>
                </div>

                <div className="no-print" style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <button
                        onClick={printPayslip}
                        style={{
                            background: '#2563eb',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem 2rem',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Print / Save as PDF
                    </button>

                    {/* Print Styles */}
                    <style>{`
                        @media print {
                            body * {
                                visibility: hidden;
                            }
                            .payslip-container, .payslip-container * {
                                visibility: visible;
                            }
                            .payslip-container {
                                position: absolute;
                                left: 0;
                                top: 0;
                                width: 100%;
                                margin: 0;
                                padding: 0;
                                box-shadow: none;
                            }
                            .no-print {
                                display: none !important;
                            }
                        }
                    `}</style>
                </div>
            </div>
        </div>
    );
}

export default PayslipModal;
