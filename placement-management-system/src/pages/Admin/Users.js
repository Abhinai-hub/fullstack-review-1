import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { LayoutDashboard, Users, Building, Settings, Edit, Trash2, UserPlus, Shield } from 'lucide-react';

const AdminUsers = () => {
  const [selectedRole, setSelectedRole] = useState('all');
  const [showAddUser, setShowAddUser] = useState(false);

  const navigation = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/admin/users', label: 'User Management', icon: <Users size={20} /> },
    { path: '/admin/companies', label: 'Companies', icon: <Building size={20} /> },
    { path: '/admin/settings', label: 'Settings', icon: <Settings size={20} /> }
  ];

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@university.edu',
      role: 'student',
      status: 'active',
      joinDate: '2023-08-15',
      lastActive: '2 hours ago'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@university.edu',
      role: 'student',
      status: 'active',
      joinDate: '2023-08-15',
      lastActive: '1 day ago'
    },
    {
      id: 3,
      name: 'TechCorp HR',
      email: 'hr@techcorp.com',
      role: 'employer',
      status: 'active',
      joinDate: '2023-09-01',
      lastActive: '5 hours ago'
    },
    {
      id: 4,
      name: 'Dr. Smith',
      email: 'smith@university.edu',
      role: 'officer',
      status: 'active',
      joinDate: '2023-07-01',
      lastActive: '30 mins ago'
    },
    {
      id: 5,
      name: 'DataSoft Recruiter',
      email: 'recruiter@datasoft.com',
      role: 'employer',
      status: 'pending',
      joinDate: '2024-01-15',
      lastActive: '1 hour ago'
    }
  ];

  const filteredUsers = selectedRole === 'all' 
    ? users 
    : users.filter(u => u.role === selectedRole);

  const handleDeleteUser = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      alert(`User ${user.name} deleted successfully`);
    }
  };

  return (
    <Layout navigation={navigation} title="User Management">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Filter Users</h2>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddUser(!showAddUser)}>
            <UserPlus size={16} />
            Add New User
          </button>
        </div>
        <div className="filters">
          <select
            className="filter-select"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            style={{ flex: 1 }}
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="employer">Employers</option>
            <option value="officer">Officers</option>
            <option value="admin">Administrators</option>
          </select>
          <input
            type="text"
            className="filter-input"
            placeholder="🔍 Search by name or email..."
            style={{ flex: 2 }}
          />
          <select className="filter-select">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {showAddUser && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Add New User</h2>
          </div>
          <form>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="Enter full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="Enter email" />
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-input">
                  <option>Student</option>
                  <option>Employer</option>
                  <option>Officer</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-input">
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Suspended</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary">
                <UserPlus size={20} />
                Create User
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowAddUser(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">User List ({filteredUsers.length})</h2>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Last Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td>
                  <span className={`badge ${
                    user.role === 'admin' ? 'badge-danger' :
                    user.role === 'officer' ? 'badge-warning' :
                    user.role === 'employer' ? 'badge-info' : 'badge-primary'
                  }`}>
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </td>
                <td>
                  <span className={`badge ${
                    user.status === 'active' ? 'badge-success' :
                    user.status === 'pending' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                  </span>
                </td>
                <td>{user.joinDate}</td>
                <td>{user.lastActive}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-sm btn-primary" title="Edit">
                      <Edit size={16} />
                    </button>
                    <button className="btn btn-sm btn-secondary" title="Permissions">
                      <Shield size={16} />
                    </button>
                    <button 
                      className="btn btn-sm btn-danger" 
                      title="Delete"
                      onClick={() => handleDeleteUser(user)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <div className="stat-card">
          <div className="stat-value">450</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">68</div>
          <div className="stat-label">Employers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">10</div>
          <div className="stat-label">Officers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">5</div>
          <div className="stat-label">Admins</div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminUsers;
