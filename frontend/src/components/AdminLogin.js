import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function AdminLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const login = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                username,
                password
            });
            if (res.data.message === "Login successful") {
                const { role, username: realUsername } = res.data;
                if (role !== 'admin') {
                    setError("Access Denied: You do not have admin privileges.");
                    return;
                }
                localStorage.setItem("role", role);
                localStorage.setItem("username", realUsername);
                navigate("/admin");
            } else {
                setError(res.data.message);
            }
        } catch (err) {
            console.error("Admin Login Error:", err.message);
            setError("Failed to connect to the server. Please check your network.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1rem' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', border: '1px solid var(--primary-color)' }}>
                <h2 className="text-center" style={{ marginBottom: '0.5rem' }}>Admin Login</h2>
                <p className="text-center" style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>Secure Admin Console</p>

                {error && (
                    <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        {error}
                    </div>
                )}

                <div className="form-group">
                    <label className="form-label">Username</label>
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Enter admin username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                        className="form-input"
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="btn btn-primary w-full"
                    onClick={login}
                    disabled={loading}
                    style={{ background: 'var(--secondary-color)' }}
                >
                    {loading ? 'Logging in...' : 'Admin Login'}
                </button>

                <div className="text-center" style={{ marginTop: '1.5rem' }}>
                    <Link to="/" style={{ fontSize: '0.9rem' }}>&larr; Back to Employee Login</Link>
                </div>
            </div>
        </div>
    );
}
export default AdminLogin;
