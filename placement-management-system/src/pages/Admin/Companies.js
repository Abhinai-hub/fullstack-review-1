import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, Building, Settings, CheckCircle, XCircle, Eye } from 'lucide-react';

const AdminCompanies = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);

  const navigation = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/admin/users', label: 'User Management', icon: <Users size={20} /> },
    { path: '/admin/companies', label: 'Companies', icon: <Building size={20} /> },
    { path: '/admin/settings', label: 'Settings', icon: <Settings size={20} /> }
  ];

  const companies = [
    {
      id: 1,
      name: 'TechCorp Solutions',
      industry: 'Information Technology',
      size: '1000-5000',
      website: 'www.techcorp.com',
      email: 'hr@techcorp.com',
      status: 'verified',
      registeredDate: '2023-09-01',
      jobsPosted: 8,
      studentsHired: 35
    },
    {
      id: 2,
      name: 'DataSoft Analytics',
      industry: 'Data Science',
      size: '500-1000',
      website: 'www.datasoft.com',
      email: 'recruiter@datasoft.com',
      status: 'verified',
      registeredDate: '2023-10-15',
      jobsPosted: 5,
      studentsHired: 28
    },
    {
      id: 3,
      name: 'CloudNet Systems',
      industry: 'Cloud Computing',
      size: '200-500',
      website: 'www.cloudnet.com',
      email: 'hr@cloudnet.com',
      status: 'verified',
      registeredDate: '2023-11-20',
      jobsPosted: 6,
      studentsHired: 22
    },
    {
      id: 4,
      name: 'StartupX Technologies',
      industry: 'Software Development',
      size: '50-200',
      website: 'www.startupx.com',
      email: 'contact@startupx.com',
      status: 'pending',
      registeredDate: '2024-01-15',
      jobsPosted: 2,
      studentsHired: 0
    },
    {
      id: 5,
      name: 'InnovateTech Labs',
      industry: 'AI & Machine Learning',
      size: '100-500',
      website: 'www.innovatetech.com',
      email: 'hr@innovatetech.com',
      status: 'pending',
      registeredDate: '2024-01-18',
      jobsPosted: 1,
      studentsHired: 0
    }
  ];

  const handleVerify = (company) => {
    alert(`${company.name} has been verified successfully!`);
  };

  const handleReject = (company) => {
    if (window.confirm(`Are you sure you want to reject ${company.name}?`)) {
      alert(`${company.name} has been rejected.`);
    }
  };

  return (
    <Layout navigation={navigation} title="Company Management">
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-value">68</div>
          <div className="stat-label">Total Companies</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">56</div>
          <div className="stat-label">Verified</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">12</div>
          <div className="stat-label">Pending Approval</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">42</div>
          <div className="stat-label">Active Recruiters</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Filter Companies</h2>
        </div>
        <div className="filters">
          <input
            type="text"
            className="filter-input"
            placeholder="🔍 Search companies..."
            style={{ flex: 2 }}
          />
          <select className="filter-select">
            <option value="all">All Status</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
          <select className="filter-select">
            <option value="all">All Industries</option>
            <option value="it">Information Technology</option>
            <option value="finance">Finance</option>
            <option value="consulting">Consulting</option>
          </select>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Company List ({companies.length})</h2>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Industry</th>
              <th>Size</th>
              <th>Status</th>
              <th>Jobs Posted</th>
              <th>Students Hired</th>
              <th>Registered</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map(company => (
              <tr key={company.id}>
                <td>
                  <div>
                    <strong>{company.name}</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{company.email}</div>
                  </div>
                </td>
                <td>{company.industry}</td>
                <td>{company.size}</td>
                <td>
                  <span className={`badge ${
                    company.status === 'verified' ? 'badge-success' :
                    company.status === 'pending' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
                  </span>
                </td>
                <td>{company.jobsPosted}</td>
                <td>{company.studentsHired}</td>
                <td>{company.registeredDate}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => setSelectedCompany(company)}
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    {company.status === 'pending' && (
                      <>
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleVerify(company)}
                          title="Verify"
                        >
                          <CheckCircle size={16} />
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleReject(company)}
                          title="Reject"
                        >
                          <XCircle size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedCompany && (
        <div className="modal-overlay" onClick={() => setSelectedCompany(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Company Details</h2>
              <button className="close-btn" onClick={() => setSelectedCompany(null)}>✕</button>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '16px',
                  background: 'var(--gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '32px',
                  fontWeight: '700'
                }}>
                  {selectedCompany.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '24px', marginBottom: '4px' }}>{selectedCompany.name}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.industry}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <strong>Website:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.website}</p>
                </div>
                <div>
                  <strong>Email:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.email}</p>
                </div>
                <div>
                  <strong>Company Size:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.size} employees</p>
                </div>
                <div>
                  <strong>Registered:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.registeredDate}</p>
                </div>
                <div>
                  <strong>Jobs Posted:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.jobsPosted}</p>
                </div>
                <div>
                  <strong>Students Hired:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCompany.studentsHired}</p>
                </div>
              </div>

              <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px', marginBottom: '24px' }}>
                <strong>Verification Status:</strong>
                <div style={{ marginTop: '8px' }}>
                  <span className={`badge ${
                    selectedCompany.status === 'verified' ? 'badge-success' :
                    selectedCompany.status === 'pending' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {selectedCompany.status.charAt(0).toUpperCase() + selectedCompany.status.slice(1)}
                  </span>
                </div>
              </div>

              {selectedCompany.status === 'pending' && (
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    className="btn btn-success"
                    onClick={() => handleVerify(selectedCompany)}
                    style={{ flex: 1 }}
                  >
                    <CheckCircle size={20} />
                    Verify Company
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleReject(selectedCompany)}
                    style={{ flex: 1 }}
                  >
                    <XCircle size={20} />
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AdminCompanies;
