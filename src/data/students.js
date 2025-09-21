export const students = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    enrollmentDate: '2024-01-15',
    status: 'active',
    courses: ['React Fundamentals', 'JavaScript Advanced'],
    progress: 85,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
    lastActivity: '2 hours ago',
    totalCourses: 2,
    completedCourses: 1,
    averageScore: 92,
    joinDate: '2024-01-15',
    bio: 'Passionate about web development and always eager to learn new technologies.',
    location: 'San Francisco, CA',
    timezone: 'PST'
  },
  {
    id: 2,
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    phone: '+1 (555) 234-5678',
    enrollmentDate: '2024-01-20',
    status: 'active',
    courses: ['CSS Mastery', 'UI/UX Design'],
    progress: 72,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    lastActivity: '1 day ago',
    totalCourses: 2,
    completedCourses: 0,
    averageScore: 88,
    joinDate: '2024-01-20',
    bio: 'Frontend developer with a keen eye for design and user experience.',
    location: 'New York, NY',
    timezone: 'EST'
  },
  {
    id: 3,
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 (555) 345-6789',
    enrollmentDate: '2024-02-01',
    status: 'active',
    courses: ['Python for Data Science', 'Machine Learning Basics'],
    progress: 95,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    lastActivity: '30 minutes ago',
    totalCourses: 2,
    completedCourses: 1,
    averageScore: 96,
    joinDate: '2024-02-01',
    bio: 'Data scientist and machine learning enthusiast.',
    location: 'Seattle, WA',
    timezone: 'PST'
  },
  {
    id: 4,
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@email.com',
    phone: '+1 (555) 456-7890',
    enrollmentDate: '2024-02-10',
    status: 'inactive',
    courses: ['Node.js Backend Development'],
    progress: 45,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    lastActivity: '1 week ago',
    totalCourses: 1,
    completedCourses: 0,
    averageScore: 78,
    joinDate: '2024-02-10',
    bio: 'Full-stack developer learning backend technologies.',
    location: 'Austin, TX',
    timezone: 'CST'
  },
  {
    id: 5,
    name: 'Lisa Wang',
    email: 'lisa.wang@email.com',
    phone: '+1 (555) 567-8901',
    enrollmentDate: '2024-02-15',
    status: 'active',
    courses: ['UI/UX Design Principles', 'Figma Mastery'],
    progress: 60,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',
    lastActivity: '3 hours ago',
    totalCourses: 2,
    completedCourses: 0,
    averageScore: 91,
    joinDate: '2024-02-15',
    bio: 'UI/UX designer passionate about creating beautiful and functional interfaces.',
    location: 'Los Angeles, CA',
    timezone: 'PST'
  },
  {
    id: 6,
    name: 'David Kim',
    email: 'david.kim@email.com',
    phone: '+1 (555) 678-9012',
    enrollmentDate: '2024-02-20',
    status: 'pending',
    courses: [],
    progress: 0,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
    lastActivity: 'Never',
    totalCourses: 0,
    completedCourses: 0,
    averageScore: 0,
    joinDate: '2024-02-20',
    bio: 'New student ready to start their learning journey.',
    location: 'Chicago, IL',
    timezone: 'CST'
  }
]

export const getStudentById = (id) => {
  return students.find(student => student.id === parseInt(id))
}

export const getStudentsByStatus = (status) => {
  return students.filter(student => student.status === status)
}

export const getActiveStudents = () => {
  return students.filter(student => student.status === 'active')
}
