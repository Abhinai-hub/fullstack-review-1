import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, Users, Building, Save } from 'lucide-react';

const EmployerProfile = () => {
  const [company, setCompany] = useState({
    name: 'TechCorp Solutions',
    industry: 'Information Technology',
    size: '1000-5000',
    website: 'www.techcorp.com',
    email: 'hr@techcorp.com',
    phone: '+91 9876543210',
    address: 'Bangalore, Karnataka',
    description: 'Leading technology company specializing in software development and cloud solutions.',
    founded: '2010'
  });

  const navigation = [
    { path: '/employer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/employer/post-job', label: 'Post Job', icon: <Briefcase size={20} /> },
    { path: '/employer/candidates', label: 'Candidates', icon: <Users size={20} /> },
    { path: '/employer/profile', label: 'Company Profile', icon: <Building size={20} /> }
  ];

  const handleSave = () => {
    alert('Company profile updated successfully!');
  };

  return (
    <Layout navigation={navigation} title="Company Profile">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '20px',
              background: 'var(--gradient)',
              margin: '0 auto 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '48px',
              fontWeight: '700'
            }}>
              {company.name.charAt(0)}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>{company.name}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>{company.industry}</p>
            <div className="badge badge-success" style={{ marginBottom: '16px' }}>Verified Company</div>
          </div>

          <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>Company Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Active Jobs</span>
                <strong>8</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Total Hires</span>
                <strong>45</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Founded</span>
                <strong>{company.founded}</strong>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Company Information</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={company.name}
                  onChange={(e) => setCompany({ ...company, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Industry</label>
                <input
                  type="text"
                  className="form-input"
                  value={company.industry}
                  onChange={(e) => setCompany({ ...company, industry: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Company Size</label>
                <select
                  className="form-input"
                  value={company.size}
                  onChange={(e) => setCompany({ ...company, size: e.target.value })}
                >
                  <option>1-50</option>
                  <option>51-200</option>
                  <option>201-500</option>
                  <option>501-1000</option>
                  <option>1000-5000</option>
                  <option>5000+</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Founded Year</label>
                <input
                  type="text"
                  className="form-input"
                  value={company.founded}
                  onChange={(e) => setCompany({ ...company, founded: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Website</label>
                <input
                  type="text"
                  className="form-input"
                  value={company.website}
                  onChange={(e) => setCompany({ ...company, website: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={company.email}
                  onChange={(e) => setCompany({ ...company, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-input"
                  value={company.phone}
                  onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-input"
                  value={company.address}
                  onChange={(e) => setCompany({ ...company, address: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">About Company</h2>
            </div>
            <div className="form-group">
              <label className="form-label">Company Description</label>
              <textarea
                className="form-input"
                rows="6"
                value={company.description}
                onChange={(e) => setCompany({ ...company, description: e.target.value })}
              />
            </div>
          </div>

          <button className="btn btn-primary" onClick={handleSave} style={{ width: '100%' }}>
            <Save size={20} />
            Save Changes
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default EmployerProfile;
