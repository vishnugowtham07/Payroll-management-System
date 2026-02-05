import React from 'react';

function PayoutStats({ payrolls }) {
    const totalRecords = payrolls.length;
    const totalPayout = payrolls.reduce((acc, curr) => acc + curr.totalSalary, 0);
    const totalTax = payrolls.reduce((acc, curr) => acc + (curr.tax || 0), 0);

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
        }}>
            <div className="card" style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: 'white' }}>
                <h4 style={{ fontSize: '0.9rem', opacity: 0.8 }}>Total Records</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalRecords}</div>
            </div>
            <div className="card" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white' }}>
                <h4 style={{ fontSize: '0.9rem', opacity: 0.8 }}>Total Net Payout</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>Rs {totalPayout.toLocaleString()}</div>
            </div>
            <div className="card" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: 'white' }}>
                <h4 style={{ fontSize: '0.9rem', opacity: 0.8 }}>Total Tax Collected</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>Rs {totalTax.toLocaleString()}</div>
            </div>
        </div>
    );
}

export default PayoutStats;
