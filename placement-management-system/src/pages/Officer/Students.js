import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, FileText, Megaphone, Eye, Download } from 'lucide-react';

const OfficerStudents = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const navigation = [
    { path: '/officer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/officer/students', label: 'Students', icon: <Users size={20} /> },
    { path: '/officer/reports', label: 'Reports', icon: <FileText size={20} /> },
    { path: '/officer/announcements', label: 'Announcements', icon: <Megaphone size={20} /> }
  ];

  const students = [
    {
      id: 1,
      name: 'John Doe',
      rollNo: 'CS2020001',
      email: 'john@university.edu',
      branch: 'Computer Science',
      year: '4th Year',
      cgpa: '8.5',
      skills: ['React', 'Node.js', 'Python'],
      applications: 12,
      status: 'Placed',
      company: 'TechCorp',
      package: '₹12 LPA'
    },
    {
      id: 2,
      name: 'Jane Smith',
      rollNo: 'IT2020015',
      email: 'jane@university.edu',
      branch: 'Information Technology',
      year: '4th Year',
      cgpa: '9.0',
      skills: ['Java', 'Spring', 'AWS'],
      applications: 8,
      status: 'In Process',
      company: '-',
      package: '-'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      rollNo: 'CS2020045',
      email: 'mike@university.edu',
      branch: 'Computer Science',
      year: '4th Year',
      cgpa: '8.8',
      skills: ['Python', 'ML', 'TensorFlow'],
      applications: 15,
      status: 'Placed',
      company: 'DataSoft',
      package: '₹14 LPA'
    },
    {
      id: 4,
      name: 'Sarah Williams',
      rollNo: 'ECE2020032',
      email: 'sarah@university.edu',
      branch: 'Electronics',
      year: '4th Year',
      cgpa: '8.3',
      skills: ['Embedded C', 'IoT', 'VLSI'],
      applications: 6,
      status: 'In Process',
      company: '-',
      package: '-'
    },
    {
      id: 5,
      name: 'Alex Brown',
      rollNo: 'IT2020028',
      email: 'alex@university.edu',
      branch: 'Information Technology',
      year: '4th Year',
      cgpa: '8.7',
      skills: ['React', 'Angular', 'Node.js'],
      applications: 10,
      status: 'Placed',
      company: 'WebWorks',
      package: '₹11 LPA'
    }
  ];

  return (
    <Layout navigation={navigation} title="Student Records">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Search & Filter</h2>
        </div>
        <div className="filters">
          <input
            type="text"
            className="filter-input"
            placeholder="🔍 Search by name, roll number, email..."
            style={{ flex: 2 }}
          />
          <select className="filter-select">
            <option value="">All Branches</option>
            <option value="cs">Computer Science</option>
            <option value="it">Information Technology</option>
            <option value="ece">Electronics</option>
            <option value="mech">Mechanical</option>
          </select>
          <select className="filter-select">
            <option value="">All Status</option>
            <option value="placed">Placed</option>
            <option value="process">In Process</option>
            <option value="not-placed">Not Placed</option>
          </select>
          <button className="btn btn-primary btn-sm">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Student Database ({students.length})</h2>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Branch</th>
              <th>CGPA</th>
              <th>Applications</th>
              <th>Status</th>
              <th>Company</th>
              <th>Package</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td><strong>{student.rollNo}</strong></td>
                <td>
                  <div>
                    <strong>{student.name}</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{student.email}</div>
                  </div>
                </td>
                <td>{student.branch}</td>
                <td><strong>{student.cgpa}</strong></td>
                <td>{student.applications}</td>
                <td>
                  <span className={`badge ${
                    student.status === 'Placed' ? 'badge-success' :
                    student.status === 'In Process' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td>{student.company}</td>
                <td>{student.package}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <Eye size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Student Details</h2>
              <button className="close-btn" onClick={() => setSelectedStudent(null)}>✕</button>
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
                  {selectedStudent.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '24px', marginBottom: '4px' }}>{selectedStudent.name}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedStudent.rollNo}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <strong>Email:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedStudent.email}</p>
                </div>
                <div>
                  <strong>Branch:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedStudent.branch}</p>
                </div>
                <div>
                  <strong>Year:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedStudent.year}</p>
                </div>
                <div>
                  <strong>CGPA:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedStudent.cgpa}</p>
                </div>
                <div>
                  <strong>Applications:</strong>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedStudent.applications}</p>
                </div>
                <div>
                  <strong>Status:</strong>
                  <span className={`badge ${
                    selectedStudent.status === 'Placed' ? 'badge-success' :
                    selectedStudent.status === 'In Process' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {selectedStudent.status}
                  </span>
                </div>
              </div>

              {selectedStudent.status === 'Placed' && (
                <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px', marginBottom: '24px' }}>
                  <strong>Placement Details:</strong>
                  <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Company: {selectedStudent.company}</span>
                    <span className="badge badge-success">{selectedStudent.package}</span>
                  </div>
                </div>
              )}

              <div style={{ marginBottom: '24px' }}>
                <strong>Skills:</strong>
                <div className="job-tags" style={{ marginTop: '8px' }}>
                  {selectedStudent.skills.map((skill, idx) => (
                    <span key={idx} className="tag">{skill}</span>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%' }}>
                <Download size={20} />
                Download Complete Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default OfficerStudents;
