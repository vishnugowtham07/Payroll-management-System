import React from 'react';

function EmployeeList({ users, selectedUser, onSelectUser, onDeleteUser }) {
    return (
        <aside style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Employees</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button
                    onClick={() => onSelectUser(null)}
                    style={{
                        padding: '0.75rem',
                        textAlign: 'left',
                        background: selectedUser === null ? 'var(--primary-color)' : 'transparent',
                        color: selectedUser === null ? 'white' : 'var(--text-primary)',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}
                >
                    View All Records
                </button>
                {users.map(u => (
                    <div key={u._id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                            onClick={() => onSelectUser(u)}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                textAlign: 'left',
                                background: selectedUser?.username === u.username ? 'var(--primary-color)' : 'transparent',
                                color: selectedUser?.username === u.username ? 'white' : 'var(--text-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span>{u.username}</span>
                                <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>{u.employeeId}</span>
                            </div>
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                if (window.confirm(`Are you sure you want to delete ${u.username}? This will also delete all their payroll records.`)) {
                                    onDeleteUser(u._id);
                                }
                            }}
                            style={{
                                padding: '0.4rem',
                                background: 'transparent',
                                color: 'rgba(239, 68, 68, 0.4)',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '1.2rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '28px',
                                height: '28px',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = 'var(--error-color)'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(239, 68, 68, 0.4)'; e.currentTarget.style.background = 'transparent'; }}
                            title="Delete Employee"
                        >
                            &times;
                        </button>
                    </div>
                ))}
            </div>
        </aside>
    );
}

export default EmployeeList;
