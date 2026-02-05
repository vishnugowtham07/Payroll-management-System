import Payroll from "./Payroll";
import { Link } from "react-router-dom";
import logo from "../logo.png";

function UserDashboard() {
    return (
        <div style={{ minHeight: '100vh' }}>
            <header style={{
                background: 'var(--glass-bg)',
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
                    <h1 style={{ fontSize: '1.25rem' }}>Pay Roll System</h1>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Employee Portal</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 'bold' }}>{localStorage.getItem('employeeId')}</span>
                    </div>
                    <Link to="/" className="btn" style={{
                        padding: '0.5rem 1rem',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--error-color)',
                        fontSize: '0.8rem'
                    }}>Logout</Link>
                </div>
            </header>

            <main className="container" style={{ marginTop: '2rem' }}>
                <div className="card">
                    <Payroll isAdmin={false} allowAdd={false} />
                </div>
            </main>
        </div>
    );
}

export default UserDashboard;
