import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, FileText, Megaphone, TrendingUp, GraduationCap, Building, Target } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const OfficerDashboard = () => {
  const navigate = useNavigate();

  const navigation = [
    { path: '/officer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/officer/students', label: 'Students', icon: <Users size={20} /> },
    { path: '/officer/reports', label: 'Reports', icon: <FileText size={20} /> },
    { path: '/officer/announcements', label: 'Announcements', icon: <Megaphone size={20} /> }
  ];

  const stats = [
    { label: 'Total Students', value: '450', icon: <GraduationCap size={24} />, trend: '+25 this year', color: 'primary' },
    { label: 'Placed Students', value: '285', icon: <Target size={24} />, trend: '63% placement', color: 'success' },
    { label: 'Active Companies', value: '42', icon: <Building size={24} />, trend: '+8 this month', color: 'info' },
    { label: 'Avg Package', value: '₹8.5L', icon: <TrendingUp size={24} />, trend: '+12% from last year', color: 'warning' }
  ];

  const placementData = [
    { name: 'Placed', value: 285, color: '#10b981' },
    { name: 'In Process', value: 95, color: '#f59e0b' },
    { name: 'Not Placed', value: 70, color: '#ef4444' }
  ];

  const departmentData = [
    { dept: 'CS', placed: 95, total: 120 },
    { dept: 'IT', placed: 78, total: 100 },
    { dept: 'ECE', placed: 65, total: 110 },
    { dept: 'Mech', placed: 47, total: 120 }
  ];

  const recentPlacements = [
    { student: 'John Doe', company: 'TechCorp', package: '₹12 LPA', date: '2024-01-15' },
    { student: 'Jane Smith', company: 'DataSoft', package: '₹10 LPA', date: '2024-01-14' },
    { student: 'Mike Johnson', company: 'CloudNet', package: '₹14 LPA', date: '2024-01-13' },
    { student: 'Sarah Williams', company: 'WebWorks', package: '₹11 LPA', date: '2024-01-12' }
  ];

  return (
    <Layout navigation={navigation} title="Placement Officer Dashboard">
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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Placement Overview</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={placementData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {placementData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Department-wise Placement</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="dept" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="placed" fill="#667eea" radius={[8, 8, 0, 0]} />
              <Bar dataKey="total" fill="#e5e7eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Placements</h2>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/officer/students')}>
            View All Students
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Company</th>
              <th>Package</th>
              <th>Placement Date</th>
            </tr>
          </thead>
          <tbody>
            {recentPlacements.map((placement, idx) => (
              <tr key={idx}>
                <td><strong>{placement.student}</strong></td>
                <td>{placement.company}</td>
                <td><span className="badge badge-success">{placement.package}</span></td>
                <td>{placement.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <button className="btn btn-primary" onClick={() => navigate('/officer/students')}>
          <Users size={20} />
          Manage Students
        </button>
        <button className="btn btn-outline" onClick={() => navigate('/officer/reports')}>
          <FileText size={20} />
          Generate Reports
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/officer/announcements')}>
          <Megaphone size={20} />
          Post Announcement
        </button>
      </div>
    </Layout>
  );
};

export default OfficerDashboard;
