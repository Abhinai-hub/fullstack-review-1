import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, FileText, User, Upload, Save } from 'lucide-react';

const StudentProfile = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@university.edu',
    phone: '+91 9876543210',
    degree: 'B.Tech',
    branch: 'Computer Science',
    year: '4th Year',
    cgpa: '8.5',
    skills: 'React, Node.js, Python, SQL, AWS',
    resume: 'resume_john_doe.pdf'
  });

  const navigation = [
    { path: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/student/jobs', label: 'Browse Jobs', icon: <Briefcase size={20} /> },
    { path: '/student/applications', label: 'My Applications', icon: <FileText size={20} /> },
    { path: '/student/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const handleSave = () => {
    alert('Profile updated successfully!');
  };

  return (
    <Layout navigation={navigation} title="My Profile">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'var(--gradient)',
              margin: '0 auto 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '48px',
              fontWeight: '700'
            }}>
              {profile.name.charAt(0)}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>{profile.name}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>{profile.degree} - {profile.branch}</p>
            <div className="badge badge-success" style={{ marginBottom: '16px' }}>Profile Score: 85%</div>
          </div>

          <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>Quick Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Applications</span>
                <strong>12</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Interviews</span>
                <strong>3</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Offers</span>
                <strong>1</strong>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Personal Information</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-input"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <select
                  className="form-input"
                  value={profile.year}
                  onChange={(e) => setProfile({ ...profile, year: e.target.value })}
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Academic Details</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Degree</label>
                <input
                  type="text"
                  className="form-input"
                  value={profile.degree}
                  onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Branch</label>
                <input
                  type="text"
                  className="form-input"
                  value={profile.branch}
                  onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">CGPA</label>
                <input
                  type="text"
                  className="form-input"
                  value={profile.cgpa}
                  onChange={(e) => setProfile({ ...profile, cgpa: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Skills (comma separated)</label>
                <input
                  type="text"
                  className="form-input"
                  value={profile.skills}
                  onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Resume</h2>
            </div>
            <div style={{
              padding: '32px',
              border: '2px dashed var(--border)',
              borderRadius: '12px',
              textAlign: 'center',
              background: 'var(--bg-secondary)'
            }}>
              <Upload size={48} style={{ color: 'var(--primary)', margin: '0 auto 16px' }} />
              <p style={{ marginBottom: '8px', fontWeight: '600' }}>
                {profile.resume ? `Current: ${profile.resume}` : 'Upload your resume'}
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                PDF, DOC, DOCX (Max 5MB)
              </p>
              <button className="btn btn-primary btn-sm">
                <Upload size={16} />
                Choose File
              </button>
            </div>
          </div>

          <button className="btn btn-primary" onClick={handleSave} style={{ width: '100%' }}>
            <Save size={20} />
            Save Profile
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default StudentProfile;
