import React from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, FileText, User } from 'lucide-react';

const StudentApplications = () => {
  const navigation = [
    { path: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/student/jobs', label: 'Browse Jobs', icon: <Briefcase size={20} /> },
    { path: '/student/applications', label: 'My Applications', icon: <FileText size={20} /> },
    { path: '/student/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const applications = [
    {
      id: 1,
      company: 'TechCorp',
      role: 'Software Engineer',
      appliedDate: '2024-01-15',
      status: 'Under Review',
      statusColor: 'warning',
      location: 'Bangalore',
      salary: '₹8-12 LPA',
      timeline: [
        { stage: 'Applied', completed: true, date: 'Jan 15' },
        { stage: 'Under Review', completed: true, date: 'Jan 16' },
        { stage: 'Interview', completed: false, date: '-' },
        { stage: 'Offer', completed: false, date: '-' }
      ]
    },
    {
      id: 2,
      company: 'DataSoft',
      role: 'Data Analyst',
      appliedDate: '2024-01-10',
      status: 'Shortlisted',
      statusColor: 'success',
      location: 'Mumbai',
      salary: '₹6-10 LPA',
      timeline: [
        { stage: 'Applied', completed: true, date: 'Jan 10' },
        { stage: 'Under Review', completed: true, date: 'Jan 11' },
        { stage: 'Shortlisted', completed: true, date: 'Jan 14' },
        { stage: 'Interview', completed: false, date: 'Jan 20' }
      ]
    },
    {
      id: 3,
      company: 'WebWorks',
      role: 'Frontend Developer',
      appliedDate: '2024-01-12',
      status: 'Applied',
      statusColor: 'info',
      location: 'Hyderabad',
      salary: '₹7-11 LPA',
      timeline: [
        { stage: 'Applied', completed: true, date: 'Jan 12' },
        { stage: 'Under Review', completed: false, date: '-' },
        { stage: 'Interview', completed: false, date: '-' },
        { stage: 'Offer', completed: false, date: '-' }
      ]
    },
    {
      id: 4,
      company: 'CloudNet',
      role: 'DevOps Engineer',
      appliedDate: '2024-01-08',
      status: 'Selected',
      statusColor: 'success',
      location: 'Pune',
      salary: '₹9-14 LPA',
      timeline: [
        { stage: 'Applied', completed: true, date: 'Jan 8' },
        { stage: 'Interview', completed: true, date: 'Jan 12' },
        { stage: 'Selected', completed: true, date: 'Jan 15' },
        { stage: 'Offer Letter', completed: true, date: 'Jan 16' }
      ]
    },
    {
      id: 5,
      company: 'StartupX',
      role: 'Full Stack Developer',
      appliedDate: '2024-01-05',
      status: 'Rejected',
      statusColor: 'danger',
      location: 'Remote',
      salary: '₹6-9 LPA',
      timeline: [
        { stage: 'Applied', completed: true, date: 'Jan 5' },
        { stage: 'Under Review', completed: true, date: 'Jan 6' },
        { stage: 'Rejected', completed: true, date: 'Jan 8' }
      ]
    }
  ];

  return (
    <Layout navigation={navigation} title="My Applications">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Application Tracker ({applications.length})</h2>
        </div>
        
        {applications.map(app => (
          <div key={app.id} className="card" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{app.role}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>{app.company}</p>
                <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <span>📍 {app.location}</span>
                  <span>💰 {app.salary}</span>
                  <span>📅 Applied: {app.appliedDate}</span>
                </div>
              </div>
              <span className={`badge badge-${app.statusColor}`}>{app.status}</span>
            </div>

            <div style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                {app.timeline.map((stage, idx) => (
                  <div key={idx} style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: stage.completed ? 'var(--gradient)' : 'var(--bg-secondary)',
                      border: stage.completed ? 'none' : '2px solid var(--border)',
                      margin: '0 auto 8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: stage.completed ? 'white' : 'var(--text-secondary)',
                      fontWeight: '600',
                      position: 'relative',
                      zIndex: 2
                    }}>
                      {stage.completed ? '✓' : idx + 1}
                    </div>
                    {idx < app.timeline.length - 1 && (
                      <div style={{
                        position: 'absolute',
                        top: '20px',
                        left: '50%',
                        width: '100%',
                        height: '2px',
                        background: stage.completed && app.timeline[idx + 1].completed ? 'var(--primary)' : 'var(--border)',
                        zIndex: 1
                      }} />
                    )}
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>{stage.stage}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{stage.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default StudentApplications;
