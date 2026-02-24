import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, Building, Settings, TrendingUp, UserCheck, Shield, Activity } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const navigation = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/admin/users', label: 'User Management', icon: <Users size={20} /> },
    { path: '/admin/companies', label: 'Companies', icon: <Building size={20} /> },
    { path: '/admin/settings', label: 'Settings', icon: <Settings size={20} /> }
  ];

  const stats = [
    { label: 'Total Users', value: '1,245', icon: <Users size={24} />, trend: '+45 this month', color: 'primary' },
    { label: 'Active Students', value: '450', icon: <UserCheck size={24} />, trend: '89% active', color: 'success' },
    { label: 'Registered Companies', value: '68', icon: <Building size={24} />, trend: '+12 pending', color: 'warning' },
    { label: 'System Health', value: '98%', icon: <Activity size={24} />, trend: 'All systems operational', color: 'info' }
  ];

  const userActivityData = [
    { date: 'Jan 10', students: 320, employers: 45, officers: 8 },
    { date: 'Jan 11', students: 340, employers: 48, officers: 8 },
    { date: 'Jan 12', students: 380, employers: 52, officers: 9 },
    { date: 'Jan 13', students: 420, employers: 55, officers: 9 },
    { date: 'Jan 14', students: 450, employers: 58, officers: 10 },
    { date: 'Jan 15', students: 430, employers: 62, officers: 10 }
  ];

  const systemMetrics = [
    { time: '00:00', load: 45 },
    { time: '04:00', load: 32 },
    { time: '08:00', load: 78 },
    { time: '12:00', load: 92 },
    { time: '16:00', load: 85 },
    { time: '20:00', load: 65 }
  ];

  const recentActivities = [
    { action: 'New company registered', user: 'TechStart Inc.', time: '5 mins ago', type: 'company' },
    { action: 'User role updated', user: 'john.doe@university.edu', time: '15 mins ago', type: 'user' },
    { action: 'System backup completed', user: 'System', time: '1 hour ago', type: 'system' },
    { action: 'Company verified', user: 'DataSoft Solutions', time: '2 hours ago', type: 'company' }
  ];

  return (
    <Layout navigation={navigation} title="Admin Dashboard">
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
          <h2 className="card-title">User Activity Trends</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={userActivityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip 
              contentStyle={{ 
                background: 'var(--bg-card)', 
                border: '1px solid var(--border)',
                borderRadius: '8px'
              }} 
            />
            <Area type="monotone" dataKey="students" stackId="1" stroke="#667eea" fill="#667eea" fillOpacity={0.6} />
            <Area type="monotone" dataKey="employers" stackId="1" stroke="#764ba2" fill="#764ba2" fillOpacity={0.6} />
            <Area type="monotone" dataKey="officers" stackId="1" stroke="#f093fb" fill="#f093fb" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">System Load (24h)</h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={systemMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="time" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="load" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Quick Actions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn btn-primary" onClick={() => navigate('/admin/users')}>
              <Users size={20} />
              Manage Users
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/admin/companies')}>
              <Building size={20} />
              Verify Companies
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/admin/settings')}>
              <Settings size={20} />
              System Settings
            </button>
            <button className="btn btn-success">
              <Shield size={20} />
              Security Audit
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent System Activities</h2>
        </div>
        {recentActivities.map((activity, idx) => (
          <div 
            key={idx}
            style={{
              padding: '16px',
              background: 'var(--bg-secondary)',
              borderRadius: '12px',
              marginBottom: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: activity.type === 'company' ? 'rgba(99, 102, 241, 0.2)' :
                           activity.type === 'user' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                {activity.type === 'company' ? '🏢' : activity.type === 'user' ? '👤' : '⚙️'}
              </div>
              <div>
                <strong>{activity.action}</strong>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{activity.user}</div>
              </div>
            </div>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{activity.time}</span>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
