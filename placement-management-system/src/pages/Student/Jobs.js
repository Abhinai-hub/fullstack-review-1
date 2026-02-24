import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Briefcase, FileText, User, Search, MapPin, DollarSign, Sparkles } from 'lucide-react';

const StudentJobs = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({ search: '', location: '', salary: '' });

  const navigation = [
    { path: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/student/jobs', label: 'Browse Jobs', icon: <Briefcase size={20} /> },
    { path: '/student/applications', label: 'My Applications', icon: <FileText size={20} /> },
    { path: '/student/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const jobs = [
    {
      id: 1,
      title: 'Software Engineer',
      company: 'TechCorp',
      location: 'Bangalore',
      salary: '₹8-12 LPA',
      type: 'Full-time',
      experience: '0-2 years',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      description: 'Looking for passionate developers to join our engineering team.',
      requirements: ['B.Tech/M.Tech in CS', 'Strong problem-solving skills', 'Good communication'],
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Data Analyst',
      company: 'DataSoft',
      location: 'Mumbai',
      salary: '₹6-10 LPA',
      type: 'Full-time',
      experience: '0-1 years',
      skills: ['Python', 'SQL', 'Tableau', 'Excel'],
      description: 'Join our data team to analyze and visualize business metrics.',
      requirements: ['Any Engineering degree', 'Knowledge of statistics', 'Analytical mindset'],
      posted: '3 days ago'
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'WebWorks',
      location: 'Hyderabad',
      salary: '₹7-11 LPA',
      type: 'Full-time',
      experience: '0-2 years',
      skills: ['React', 'TypeScript', 'CSS', 'Figma'],
      description: 'Create beautiful and responsive user interfaces.',
      requirements: ['B.Tech/BCA', 'Portfolio of projects', 'Eye for design'],
      posted: '1 day ago'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudNet',
      location: 'Pune',
      salary: '₹9-14 LPA',
      type: 'Full-time',
      experience: '1-3 years',
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS'],
      description: 'Manage and optimize our cloud infrastructure.',
      requirements: ['B.Tech in CS/IT', 'Linux knowledge', 'CI/CD experience'],
      posted: '5 days ago'
    },
    {
      id: 5,
      title: 'UI/UX Designer',
      company: 'DesignHub',
      location: 'Bangalore',
      salary: '₹5-9 LPA',
      type: 'Full-time',
      experience: '0-2 years',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      description: 'Design intuitive and engaging user experiences.',
      requirements: ['Design degree or portfolio', 'Creative thinking', 'Attention to detail'],
      posted: '4 days ago'
    }
  ];

  const handleApply = (job) => {
    setSelectedJob(job);
  };

  const confirmApplication = () => {
    alert(`Application submitted for ${selectedJob.title} at ${selectedJob.company}!`);
    setSelectedJob(null);
  };

  return (
    <Layout navigation={navigation} title="Browse Jobs">
      <div className="filters">
        <input
          type="text"
          className="filter-input"
          placeholder="🔍 Search jobs, companies, skills..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className="filter-select"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        >
          <option value="">All Locations</option>
          <option value="bangalore">Bangalore</option>
          <option value="mumbai">Mumbai</option>
          <option value="hyderabad">Hyderabad</option>
          <option value="pune">Pune</option>
        </select>
        <select
          className="filter-select"
          value={filters.salary}
          onChange={(e) => setFilters({ ...filters, salary: e.target.value })}
        >
          <option value="">All Salaries</option>
          <option value="5-8">₹5-8 LPA</option>
          <option value="8-12">₹8-12 LPA</option>
          <option value="12+">₹12+ LPA</option>
        </select>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Available Positions ({jobs.length})</h2>
        </div>
        {jobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div className="company-logo">{job.company.charAt(0)}</div>
              <div className="job-info">
                <h3 className="job-title">{job.title}</h3>
                <p className="company-name">{job.company}</p>
              </div>
            </div>
            <p style={{ margin: '12px 0', color: 'var(--text-secondary)' }}>{job.description}</p>
            <div className="job-meta">
              <span className="meta-item"><MapPin size={16} /> {job.location}</span>
              <span className="meta-item"><DollarSign size={16} /> {job.salary}</span>
              <span className="meta-item">⏰ {job.type}</span>
              <span className="meta-item">📅 {job.posted}</span>
            </div>
            <div className="job-tags">
              {job.skills.map((skill, idx) => (
                <span key={idx} className="tag">{skill}</span>
              ))}
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => handleApply(job)}>
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {selectedJob && (
        <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Confirm Application</h2>
              <button className="close-btn" onClick={() => setSelectedJob(null)}>✕</button>
            </div>
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{selectedJob.title}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>{selectedJob.company}</p>
              
              <div style={{ marginBottom: '16px' }}>
                <strong>Requirements:</strong>
                <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                  {selectedJob.requirements.map((req, idx) => (
                    <li key={idx} style={{ marginBottom: '4px', color: 'var(--text-secondary)' }}>{req}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <strong>Skills Required:</strong>
                <div className="job-tags" style={{ marginTop: '8px' }}>
                  {selectedJob.skills.map((skill, idx) => (
                    <span key={idx} className="tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px', marginBottom: '20px' }}>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                  ✅ Your profile matches this job. Click confirm to submit your application.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-primary" onClick={confirmApplication} style={{ flex: 1 }}>
                  Confirm & Apply
                </button>
                <button className="btn btn-secondary" onClick={() => setSelectedJob(null)} style={{ flex: 1 }}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default StudentJobs;
