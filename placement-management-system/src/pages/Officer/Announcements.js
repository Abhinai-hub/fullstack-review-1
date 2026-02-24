import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, FileText, Megaphone, Send, Edit, Trash2 } from 'lucide-react';

const OfficerAnnouncements = () => {
  const [showForm, setShowForm] = useState(false);
  const [announcement, setAnnouncement] = useState({
    title: '',
    message: '',
    priority: 'normal',
    targetAudience: 'all'
  });

  const navigation = [
    { path: '/officer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/officer/students', label: 'Students', icon: <Users size={20} /> },
    { path: '/officer/reports', label: 'Reports', icon: <FileText size={20} /> },
    { path: '/officer/announcements', label: 'Announcements', icon: <Megaphone size={20} /> }
  ];

  const announcements = [
    {
      id: 1,
      title: 'TechCorp Campus Drive - Registration Open',
      message: 'TechCorp will be conducting campus recruitment on Jan 25th. Eligible students (CGPA > 7.0) can register through the portal.',
      priority: 'high',
      date: '2024-01-15',
      author: 'Dr. Smith',
      views: 245
    },
    {
      id: 2,
      title: 'Resume Building Workshop',
      message: 'Join us for a comprehensive resume building workshop on Jan 20th at 2 PM in Auditorium A.',
      priority: 'normal',
      date: '2024-01-14',
      author: 'Dr. Smith',
      views: 189
    },
    {
      id: 3,
      title: 'Placement Preparation Resources',
      message: 'New study materials and mock interview resources have been uploaded to the resource section.',
      priority: 'low',
      date: '2024-01-12',
      author: 'Dr. Smith',
      views: 156
    },
    {
      id: 4,
      title: 'DataSoft Pre-Placement Talk',
      message: 'DataSoft will conduct a pre-placement talk on Jan 22nd. All interested students are invited to attend.',
      priority: 'high',
      date: '2024-01-10',
      author: 'Dr. Smith',
      views: 312
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Announcement posted successfully!');
    setShowForm(false);
    setAnnouncement({ title: '', message: '', priority: 'normal', targetAudience: 'all' });
  };

  return (
    <Layout navigation={navigation} title="Announcements">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Post New Announcement</h2>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => setShowForm(!showForm)}
          >
            <Megaphone size={16} />
            {showForm ? 'Cancel' : 'New Announcement'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter announcement title"
                value={announcement.title}
                onChange={(e) => setAnnouncement({ ...announcement, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea
                className="form-input"
                rows="5"
                placeholder="Enter announcement message"
                value={announcement.message}
                onChange={(e) => setAnnouncement({ ...announcement, message: e.target.value })}
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-input"
                  value={announcement.priority}
                  onChange={(e) => setAnnouncement({ ...announcement, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Target Audience</label>
                <select
                  className="form-input"
                  value={announcement.targetAudience}
                  onChange={(e) => setAnnouncement({ ...announcement, targetAudience: e.target.value })}
                >
                  <option value="all">All Students</option>
                  <option value="cs">Computer Science</option>
                  <option value="it">Information Technology</option>
                  <option value="ece">Electronics</option>
                  <option value="final">Final Year Only</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              <Send size={20} />
              Post Announcement
            </button>
          </form>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Announcements ({announcements.length})</h2>
        </div>
        {announcements.map(item => (
          <div 
            key={item.id} 
            style={{
              padding: '20px',
              background: 'var(--bg-secondary)',
              borderRadius: '12px',
              marginBottom: '16px',
              borderLeft: `4px solid ${
                item.priority === 'high' ? 'var(--danger)' :
                item.priority === 'normal' ? 'var(--primary)' : 'var(--text-secondary)'
              }`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '700' }}>{item.title}</h3>
                  <span className={`badge ${
                    item.priority === 'high' ? 'badge-danger' :
                    item.priority === 'normal' ? 'badge-primary' : 'badge-info'
                  }`}>
                    {item.priority.toUpperCase()}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>{item.message}</p>
                <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <span>📅 {item.date}</span>
                  <span>👤 {item.author}</span>
                  <span>👁️ {item.views} views</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-sm btn-secondary">
                  <Edit size={16} />
                </button>
                <button className="btn btn-sm btn-danger">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default OfficerAnnouncements;
