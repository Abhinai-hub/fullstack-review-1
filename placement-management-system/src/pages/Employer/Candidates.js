import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, Users, Building, Mail, CheckCircle, XCircle, Eye } from 'lucide-react';

const EmployerCandidates = () => {
  const [selectedJob, setSelectedJob] = useState('Software Engineer');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const navigation = [
    { path: '/employer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/employer/post-job', label: 'Post Job', icon: <Briefcase size={20} /> },
    { path: '/employer/candidates', label: 'Candidates', icon: <Users size={20} /> },
    { path: '/employer/profile', label: 'Company Profile', icon: <Building size={20} /> }
  ];

  const jobs = ['Software Engineer', 'Data Analyst', 'Frontend Developer', 'DevOps Engineer'];

  const candidates = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@university.edu',
      degree: 'B.Tech CS',
      cgpa: '8.5',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      status: 'Applied',
      appliedDate: '2024-01-15',
      resume: 'resume_john.pdf'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@university.edu',
      degree: 'B.Tech IT',
      cgpa: '9.0',
      skills: ['React', 'TypeScript', 'Python', 'Docker'],
      status: 'Under Review',
      appliedDate: '2024-01-14',
      resume: 'resume_jane.pdf'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@university.edu',
      degree: 'M.Tech CS',
      cgpa: '8.8',
      skills: ['Java', 'Spring Boot', 'Microservices', 'Kubernetes'],
      status: 'Shortlisted',
      appliedDate: '2024-01-13',
      resume: 'resume_mike.pdf'
    },
    {
      id: 4,
      name: 'Sarah Williams',
      email: 'sarah@university.edu',
      degree: 'B.Tech CS',
      cgpa: '8.7',
      skills: ['React', 'Angular', 'Vue.js', 'Node.js'],
      status: 'Applied',
      appliedDate: '2024-01-12',
      resume: 'resume_sarah.pdf'
    }
  ];

  const handleAction = (candidate, action) => {
    alert(`${action} ${candidate.name} for ${selectedJob}`);
  };

  const sendInterview = (candidate) => {
    alert(`Interview invitation sent to ${candidate.name}`);
  };

  return (
    <Layout navigation={navigation} title="Candidate Management">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Filter by Job Position</h2>
        </div>
        <div className="filters">
          <select
            className="filter-select"
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            style={{ flex: 1 }}
          >
            {jobs.map(job => (
              <option key={job} value={job}>{job}</option>
            ))}
          </select>
          <input
            type="text"
            className="filter-input"
            placeholder="🔍 Search candidates..."
            style={{ flex: 2 }}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Applicants for {selectedJob} ({candidates.length})</h2>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Education</th>
              <th>CGPA</th>
              <th>Skills</th>
              <th>Status</th>
              <th>Applied</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map(candidate => (
              <tr key={candidate.id}>
                <td>
                  <div>
                    <strong>{candidate.name}</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{candidate.email}</div>
                  </div>
                </td>
                <td>{candidate.degree}</td>
                <td><strong>{candidate.cgpa}</strong></td>
                <td>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {candidate.skills.slice(0, 2).map((skill, idx) => (
                      <span key={idx} className="tag" style={{ fontSize: '11px', padding: '4px 8px' }}>
                        {skill}
                      </span>
                    ))}
                    {candidate.skills.length > 2 && (
                      <span className="tag" style={{ fontSize: '11px', padding: '4px 8px' }}>
                        +{candidate.skills.length - 2}
                      </span>
                    )}
                  </div>
                </td>
                <td>
                  <span className={`badge ${
                    candidate.status === 'Shortlisted' ? 'badge-success' :
                    candidate.status === 'Under Review' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {candidate.status}
                  </span>
                </td>
                <td>{candidate.appliedDate}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => setSelectedCandidate(candidate)}
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => handleAction(candidate, 'Shortlisted')}
                      title="Shortlist"
                    >
                      <CheckCircle size={16} />
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleAction(candidate, 'Rejected')}
                      title="Reject"
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedCandidate && (
        <div className="modal-overlay" onClick={() => setSelectedCandidate(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Candidate Details</h2>
              <button className="close-btn" onClick={() => setSelectedCandidate(null)}>✕</button>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'var(--gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '32px',
                  fontWeight: '700'
                }}>
                  {selectedCandidate.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '24px', marginBottom: '4px' }}>{selectedCandidate.name}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCandidate.email}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <strong>Education:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCandidate.degree}</p>
                </div>
                <div>
                  <strong>CGPA:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCandidate.cgpa}</p>
                </div>
                <div>
                  <strong>Applied Date:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedCandidate.appliedDate}</p>
                </div>
                <div>
                  <strong>Status:</strong>
                  <span className={`badge ${
                    selectedCandidate.status === 'Shortlisted' ? 'badge-success' :
                    selectedCandidate.status === 'Under Review' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {selectedCandidate.status}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <strong>Skills:</strong>
                <div className="job-tags" style={{ marginTop: '8px' }}>
                  {selectedCandidate.skills.map((skill, idx) => (
                    <span key={idx} className="tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <strong>Resume:</strong>
                <div style={{
                  padding: '16px',
                  background: 'var(--bg-secondary)',
                  borderRadius: '12px',
                  marginTop: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>📄 {selectedCandidate.resume}</span>
                  <button className="btn btn-sm btn-primary">Download</button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => sendInterview(selectedCandidate)}
                  style={{ flex: 1 }}
                >
                  <Mail size={20} />
                  Send Interview Invite
                </button>
                <button
                  className="btn btn-success"
                  onClick={() => handleAction(selectedCandidate, 'Selected')}
                  style={{ flex: 1 }}
                >
                  <CheckCircle size={20} />
                  Select Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default EmployerCandidates;
