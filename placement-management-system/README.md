# Placement Management System

A modern, multi-role placement management web application designed for colleges and universities to manage campus recruitment activities efficiently.

## Features

### 🎓 Student Features
- Secure login and profile creation with academic details
- Resume upload functionality
- Dashboard with AI-recommended jobs
- Job browsing with advanced filters (location, role, salary, skills)
- One-click job application with confirmation
- Application tracking with status indicators
- Real-time notifications panel

### 💼 Employer Features
- Recruiter registration and company profile management
- Dashboard with posted jobs and applicant statistics
- Job posting form with detailed requirements
- Candidate management panel with shortlist/selection actions
- Communication interface for interview invitations
- Analytics and charts

### 👨‍💼 Placement Officer Features
- Overview dashboard with placement statistics
- Student records database with search and filters
- Employer coordination panel
- Report generation with interactive charts
- Announcement posting system
- Department-wise analytics

### 🔐 Administrator Features
- User management (students, recruiters, officers)
- System configuration settings
- Company verification and approval workflow
- Analytics dashboard with performance trends
- Role-based access control management
- System maintenance tools

## Design Highlights

- ✨ Clean modern UI with sidebar navigation
- 📊 Card-based dashboard layout with analytics widgets
- 🎨 Professional gradient color palette (blue/purple theme)
- 📱 Responsive web design for desktop and tablet
- 🌓 Dark/light theme toggle
- 🔔 Real-time notification system
- 📈 Interactive charts and graphs using Recharts
- 🎯 AI-based job recommendation section
- 📊 Progress tracker with placement readiness score

## Tech Stack

- **Frontend Framework:** React 18
- **Routing:** React Router DOM v6
- **Charts:** Recharts
- **Icons:** Lucide React
- **Styling:** Custom CSS with CSS Variables

## Installation

1. Navigate to the project directory:
```bash
cd placement-management-system
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
placement-management-system/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Layout.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── ThemeContext.js
│   ├── pages/
│   │   ├── Student/
│   │   │   ├── Dashboard.js
│   │   │   ├── Jobs.js
│   │   │   ├── Applications.js
│   │   │   └── Profile.js
│   │   ├── Employer/
│   │   │   ├── Dashboard.js
│   │   │   ├── PostJob.js
│   │   │   ├── Candidates.js
│   │   │   └── Profile.js
│   │   ├── Officer/
│   │   │   ├── Dashboard.js
│   │   │   ├── Students.js
│   │   │   ├── Reports.js
│   │   │   └── Announcements.js
│   │   ├── Admin/
│   │   │   ├── Dashboard.js
│   │   │   ├── Users.js
│   │   │   ├── Companies.js
│   │   │   └── Settings.js
│   │   └── Login.js
│   ├── styles/
│   │   └── App.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## User Roles & Access

### Student
- Login → Browse Jobs → Apply → Track Applications → View Notifications

### Employer
- Login → Post Jobs → Review Applications → Shortlist Candidates → Send Invitations

### Placement Officer
- Login → Monitor Progress → Manage Students → Generate Reports → Post Announcements

### Administrator
- Login → Manage Users → Verify Companies → Configure System → View Analytics

## Demo Credentials

You can login with any email/password combination. The role is selected during login:
- **Student:** Select "Student" role
- **Employer:** Select "Employer" role
- **Officer:** Select "Officer" role
- **Admin:** Select "Admin" role

## Key Features Implemented

✅ Multi-role authentication system
✅ Role-based navigation and dashboards
✅ Interactive charts and analytics
✅ Job posting and application workflow
✅ Candidate management system
✅ Report generation with visualizations
✅ Announcement system
✅ User and company management
✅ Dark/light theme toggle
✅ Notification system
✅ Responsive design
✅ Modern UI/UX with gradients and animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational purposes.

## Author

Built with ❤️ using React
