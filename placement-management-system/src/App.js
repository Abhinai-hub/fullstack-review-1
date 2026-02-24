import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';
import StudentDashboard from './pages/Student/Dashboard';
import StudentJobs from './pages/Student/Jobs';
import StudentApplications from './pages/Student/Applications';
import StudentProfile from './pages/Student/Profile';
import EmployerDashboard from './pages/Employer/Dashboard';
import EmployerPostJob from './pages/Employer/PostJob';
import EmployerCandidates from './pages/Employer/Candidates';
import EmployerProfile from './pages/Employer/Profile';
import OfficerDashboard from './pages/Officer/Dashboard';
import OfficerStudents from './pages/Officer/Students';
import OfficerReports from './pages/Officer/Reports';
import OfficerAnnouncements from './pages/Officer/Announcements';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';
import AdminCompanies from './pages/Admin/Companies';
import AdminSettings from './pages/Admin/Settings';
import './styles/App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            
            {/* Student Routes */}
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/jobs" element={<StudentJobs />} />
            <Route path="/student/applications" element={<StudentApplications />} />
            <Route path="/student/profile" element={<StudentProfile />} />
            
            {/* Employer Routes */}
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/employer/post-job" element={<EmployerPostJob />} />
            <Route path="/employer/candidates" element={<EmployerCandidates />} />
            <Route path="/employer/profile" element={<EmployerProfile />} />
            
            {/* Officer Routes */}
            <Route path="/officer/dashboard" element={<OfficerDashboard />} />
            <Route path="/officer/students" element={<OfficerStudents />} />
            <Route path="/officer/reports" element={<OfficerReports />} />
            <Route path="/officer/announcements" element={<OfficerAnnouncements />} />
            
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/companies" element={<AdminCompanies />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
