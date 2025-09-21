# Learning Management System (LMS)

A modern, responsive Learning Management System built with React, Vite, and Tailwind CSS. This application provides a comprehensive platform for managing courses, students, and educational content.

## Features

### 🎯 Core Functionality
- **Dashboard**: Overview of courses, students, and learning progress
- **Course Management**: Create, edit, and organize courses with detailed information
- **Student Management**: Track student enrollments, progress, and performance
- **Authentication**: Secure login system with user management
- **Responsive Design**: Mobile-first design that works on all devices

### 📚 Course Features
- Course creation and editing
- Lesson management with video and assignment support
- Progress tracking for students
- Course categories and difficulty levels
- Instructor profiles and course ratings

### 👥 Student Features
- Student enrollment and management
- Progress tracking and analytics
- Course completion status
- Student profiles with contact information
- Activity monitoring

### 🎨 UI/UX Features
- Modern, clean interface
- Dark/light mode support
- Intuitive navigation
- Real-time updates
- Mobile-responsive design

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **Icons**: Heroicons, Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API
- **UI Components**: Headless UI

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd courseapp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Demo Credentials
- Email: `admin@lms.com`
- Password: `password`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.jsx      # Main layout with sidebar and header
├── contexts/           # React Context providers
│   └── AuthContext.jsx # Authentication context
├── data/              # Sample data and utilities
│   ├── courses.js     # Course data and helpers
│   └── students.js    # Student data and helpers
├── pages/             # Page components
│   ├── Dashboard.jsx  # Main dashboard
│   ├── Courses.jsx    # Course listing and management
│   ├── CourseDetail.jsx # Individual course details
│   ├── Students.jsx   # Student management
│   └── Login.jsx      # Authentication page
├── App.jsx            # Main app component with routing
├── main.jsx           # App entry point
└── index.css          # Global styles and Tailwind imports
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Dashboard
- Statistics overview (total students, active courses, etc.)
- Recent activity feed
- Upcoming deadlines
- Quick action buttons

### Course Management
- Course grid with search and filtering
- Course creation and editing
- Progress tracking
- Instructor information
- Course ratings and reviews

### Student Management
- Student table with search and filtering
- Student profiles and contact information
- Enrollment status tracking
- Progress monitoring
- Activity history

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [React](https://reactjs.org/) for the UI framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Heroicons](https://heroicons.com/) for icons
- [Vite](https://vitejs.dev/) for the build tool