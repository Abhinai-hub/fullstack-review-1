import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, FileText, User, TrendingUp, Clock, CheckCircle, Target } from 'lucide-react';

const StudentDashboard = () => {
  const navigate = useNavigate();

  const navigation = [
    { path: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/student/jobs', label: 'Browse Jobs', icon: <Briefcase size={20} /> },
    { path: '/student/applications', label: 'My Applications', icon: <FileText size={20} /> },
    { path: '/student/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const stats = [
    { label: 'Applications Sent', value: '12', icon: <FileText size={24} />, trend: '+3 this week', color: 'primary' },
    { label: 'Interviews Scheduled', value: '3', icon: <Clock size={24} />, trend: '2 upcoming', color: 'warning' },
    { label: 'Offers Received', value: '1', icon: <CheckCircle size={24} />, trend: 'Congratulations!', color: 'success' },
    { label: 'Profile Score', value: '85%', icon: <Target size={24} />, trend: '+5% this month', color: 'info' }
  ];

  const recommendedJobs = [
    {
      id: 1,
      title: 'Software Engineer',
      company: 'TechCorp',
      location: 'Bangalore',
      salary: '₹8-12 LPA',
      type: 'Full-time',
      skills: ['React', 'Node.js', 'MongoDB'],
      match: '95%'
    },
    {
      id: 2,
      title: 'Data Analyst',
      company: 'DataSoft',
      location: 'Mumbai',
      salary: '₹6-10 LPA',
      type: 'Full-time',
      skills: ['Python', 'SQL', 'Tableau'],
      match: '88%'
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'WebWorks',
      location: 'Hyderabad',
      salary: '₹7-11 LPA',
      type: 'Full-time',
      skills: ['React', 'TypeScript', 'CSS'],
      match: '92%'
    }
  ];

  const recentApplications = [
    { company: 'TechCorp', role: 'Software Engineer', status: 'Under Review', date: '2 days ago' },
    { company: 'DataSoft', role: 'Data Analyst', status: 'Shortlisted', date: '5 days ago' },
    { company: 'CloudNet', role: 'DevOps Engineer', status: 'Applied', date: '1 week ago' }
  ];

  return (
    <Layout navigation={navigation} title="Student Dashboard">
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

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🎯 AI-Recommended Jobs For You</h2>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/student/jobs')}>
            View All Jobs
          </button>
        </div>
        {recommendedJobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div className="company-logo">{job.company.charAt(0)}</div>
              <div className="job-info">
                <h3 className="job-title">{job.title}</h3>
                <p className="company-name">{job.company}</p>
              </div>
              <span className="badge badge-success">{job.match} Match</span>
            </div>
            <div className="job-meta">
              <span className="meta-item">📍 {job.location}</span>
              <span className="meta-item">💰 {job.salary}</span>
              <span className="meta-item">⏰ {job.type}</span>
            </div>
            <div className="job-tags">
              {job.skills.map((skill, idx) => (
                <span key={idx} className="tag">{skill}</span>
              ))}
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/student/jobs')}>
              Apply Now
            </button>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Applications</h2>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/student/applications')}>
            View All
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Status</th>
              <th>Applied</th>
            </tr>
          </thead>
          <tbody>
            {recentApplications.map((app, idx) => (
              <tr key={idx}>
                <td>{app.company}</td>
                <td>{app.role}</td>
                <td>
                  <span className={`badge ${
                    app.status === 'Shortlisted' ? 'badge-success' :
                    app.status === 'Under Review' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td>{app.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
