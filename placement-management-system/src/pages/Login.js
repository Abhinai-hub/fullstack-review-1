import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Briefcase, Users, Shield } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const roles = [
    { id: 'student', label: 'Student', icon: <GraduationCap size={20} /> },
    { id: 'employer', label: 'Employer', icon: <Briefcase size={20} /> },
    { id: 'officer', label: 'Officer', icon: <Users size={20} /> },
    { id: 'admin', label: 'Admin', icon: <Shield size={20} /> }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password, role);
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">P</div>
          <h1 className="login-title">Placement Portal</h1>
          <p className="login-subtitle">Campus Recruitment Management System</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="role-selector">
            {roles.map(r => (
              <button
                key={r.id}
                type="button"
                className={`role-btn ${role === r.id ? 'active' : ''}`}
                onClick={() => setRole(r.id)}
              >
                {r.icon}
                <span style={{ marginLeft: '8px' }}>{r.label}</span>
              </button>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Sign In as {roles.find(r => r.id === role)?.label}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
