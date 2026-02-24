import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, Users, Building, Save } from 'lucide-react';

const EmployerPostJob = () => {
  const navigate = useNavigate();
  const [job, setJob] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    experience: '0-2 years',
    salary: '',
    description: '',
    requirements: '',
    skills: '',
    eligibility: '',
    positions: '1'
  });

  const navigation = [
    { path: '/employer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/employer/post-job', label: 'Post Job', icon: <Briefcase size={20} /> },
    { path: '/employer/candidates', label: 'Candidates', icon: <Users size={20} /> },
    { path: '/employer/profile', label: 'Company Profile', icon: <Building size={20} /> }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Job posted successfully!');
    navigate('/employer/dashboard');
  };

  return (
    <Layout navigation={navigation} title="Post New Job">
      <form onSubmit={handleSubmit}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Job Details</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Software Engineer"
                value={job.title}
                onChange={(e) => setJob({ ...job, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Engineering"
                value={job.department}
                onChange={(e) => setJob({ ...job, department: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Bangalore"
                value={job.location}
                onChange={(e) => setJob({ ...job, location: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Job Type *</label>
              <select
                className="form-input"
                value={job.type}
                onChange={(e) => setJob({ ...job, type: e.target.value })}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Experience Required</label>
              <select
                className="form-input"
                value={job.experience}
                onChange={(e) => setJob({ ...job, experience: e.target.value })}
              >
                <option>0-1 years</option>
                <option>0-2 years</option>
                <option>1-3 years</option>
                <option>2-5 years</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Salary Package (LPA) *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. 8-12"
                value={job.salary}
                onChange={(e) => setJob({ ...job, salary: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Number of Positions</label>
              <input
                type="number"
                className="form-input"
                value={job.positions}
                onChange={(e) => setJob({ ...job, positions: e.target.value })}
                min="1"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Eligibility Criteria</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. B.Tech/M.Tech, CGPA > 7.0"
                value={job.eligibility}
                onChange={(e) => setJob({ ...job, eligibility: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Job Description</h2>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-input"
              rows="5"
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              value={job.description}
              onChange={(e) => setJob({ ...job, description: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Requirements</label>
            <textarea
              className="form-input"
              rows="4"
              placeholder="List the key requirements (one per line)"
              value={job.requirements}
              onChange={(e) => setJob({ ...job, requirements: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Skills Required *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. React, Node.js, MongoDB (comma separated)"
              value={job.skills}
              onChange={(e) => setJob({ ...job, skills: e.target.value })}
              required
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            <Save size={20} />
            Post Job
          </button>
          <button 
            type="button" 
            className="btn btn-secondary" 
            style={{ flex: 1 }}
            onClick={() => navigate('/employer/dashboard')}
          >
            Cancel
          </button>
        </div>
      </form>
    </Layout>
  );
};

export default EmployerPostJob;
