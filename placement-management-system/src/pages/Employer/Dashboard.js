import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, Users, Building, TrendingUp, Eye, UserCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EmployerDashboard = () => {
  const navigate = useNavigate();

  const navigation = [
    { path: '/employer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/employer/post-job', label: 'Post Job', icon: <Briefcase size={20} /> },
    { path: '/employer/candidates', label: 'Candidates', icon: <Users size={20} /> },
    { path: '/employer/profile', label: 'Company Profile', icon: <Building size={20} /> }
  ];

  const stats = [
    { label: 'Active Jobs', value: '8', icon: <Briefcase size={24} />, trend: '+2 this month', color: 'primary' },
    { label: 'Total Applications', value: '156', icon: <Eye size={24} />, trend: '+23 this week', color: 'info' },
    { label: 'Shortlisted', value: '42', icon: <UserCheck size={24} />, trend: '27% conversion', color: 'warning' },
    { label: 'Hired', value: '12', icon: <Users size={24} />, trend: '+4 this month', color: 'success' }
  ];

  const recentJobs = [
    { title: 'Software Engineer', applications: 45, shortlisted: 12, status: 'Active' },
    { title: 'Data Analyst', applications: 38, shortlisted: 10, status: 'Active' },
    { title: 'Frontend Developer', applications: 32, shortlisted: 8, status: 'Active' },
    { title: 'DevOps Engineer', applications: 41, shortlisted: 12, status: 'Closed' }
  ];

  const chartData = [
    { name: 'Week 1', applications: 30 },
    { name: 'Week 2', applications: 45 },
    { name: 'Week 3', applications: 38 },
    { name: 'Week 4', applications: 43 }
  ];

  return (
    <Layout navigation={navigation} title="Employer Dashboard">
      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
            <div className="stat-trend up">
              <TrendingUp size={16} />
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Application Trends</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="applications" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Quick Actions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn btn-primary" onClick={() => navigate('/employer/post-job')}>
              <Briefcase size={20} />
              Post New Job
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/employer/candidates')}>
              <Users size={20} />
              View Candidates
            </button>
            <button className="btn btn-secondary">
              <Building size={20} />
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Posted Jobs</h2>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/employer/post-job')}>
            Post New Job
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Applications</th>
              <th>Shortlisted</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentJobs.map((job, idx) => (
              <tr key={idx}>
                <td><strong>{job.title}</strong></td>
                <td>{job.applications}</td>
                <td>{job.shortlisted}</td>
                <td>
                  <span className={`badge ${job.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                    {job.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary" onClick={() => navigate('/employer/candidates')}>
                    View Applicants
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default EmployerDashboard;
