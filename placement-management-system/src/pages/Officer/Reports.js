import React from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, FileText, Megaphone, Download, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const OfficerReports = () => {
  const navigation = [
    { path: '/officer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/officer/students', label: 'Students', icon: <Users size={20} /> },
    { path: '/officer/reports', label: 'Reports', icon: <FileText size={20} /> },
    { path: '/officer/announcements', label: 'Announcements', icon: <Megaphone size={20} /> }
  ];

  const monthlyData = [
    { month: 'Aug', placements: 15 },
    { month: 'Sep', placements: 28 },
    { month: 'Oct', placements: 42 },
    { month: 'Nov', placements: 65 },
    { month: 'Dec', placements: 85 },
    { month: 'Jan', placements: 50 }
  ];

  const packageData = [
    { range: '0-5 LPA', count: 45 },
    { range: '5-10 LPA', count: 125 },
    { range: '10-15 LPA', count: 85 },
    { range: '15-20 LPA', count: 25 },
    { range: '20+ LPA', count: 5 }
  ];

  const companyData = [
    { name: 'TechCorp', students: 35, color: '#667eea' },
    { name: 'DataSoft', students: 28, color: '#764ba2' },
    { name: 'CloudNet', students: 22, color: '#f093fb' },
    { name: 'WebWorks', students: 18, color: '#4facfe' },
    { name: 'Others', students: 182, color: '#43e97b' }
  ];

  const stats = [
    { label: 'Overall Placement Rate', value: '63.3%', change: '+5.2%' },
    { label: 'Average Package', value: '₹8.5 LPA', change: '+12%' },
    { label: 'Highest Package', value: '₹45 LPA', change: 'New Record' },
    { label: 'Companies Visited', value: '42', change: '+8' }
  ];

  return (
    <Layout navigation={navigation} title="Placement Reports & Analytics">
      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-trend up">
              <TrendingUp size={16} />
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Monthly Placement Trend</h2>
          <button className="btn btn-primary btn-sm">
            <Download size={16} />
            Export Chart
          </button>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip 
              contentStyle={{ 
                background: 'var(--bg-card)', 
                border: '1px solid var(--border)',
                borderRadius: '8px'
              }} 
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="placements" 
              stroke="#667eea" 
              strokeWidth={3}
              dot={{ fill: '#667eea', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Package Distribution</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={packageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="range" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="count" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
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
            <h2 className="card-title">Top Recruiting Companies</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={companyData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="students"
              >
                {companyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Generate Custom Reports</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <div style={{ padding: '20px', background: 'var(--bg-secondary)', borderRadius: '12px', textAlign: 'center' }}>
            <FileText size={32} style={{ color: 'var(--primary)', margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Department Report</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Branch-wise placement statistics
            </p>
            <button className="btn btn-primary btn-sm">
              <Download size={16} />
              Generate
            </button>
          </div>
          <div style={{ padding: '20px', background: 'var(--bg-secondary)', borderRadius: '12px', textAlign: 'center' }}>
            <FileText size={32} style={{ color: 'var(--success)', margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Company Report</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Detailed company-wise data
            </p>
            <button className="btn btn-success btn-sm">
              <Download size={16} />
              Generate
            </button>
          </div>
          <div style={{ padding: '20px', background: 'var(--bg-secondary)', borderRadius: '12px', textAlign: 'center' }}>
            <FileText size={32} style={{ color: 'var(--warning)', margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Annual Report</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Complete year-end summary
            </p>
            <button className="btn btn-secondary btn-sm">
              <Download size={16} />
              Generate
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OfficerReports;
