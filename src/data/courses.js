export const courses = [
  {
    id: 1,
    title: 'React Fundamentals',
    description: 'Learn the basics of React including components, state, and props.',
    instructor: 'John Smith',
    students: 156,
    duration: '8 weeks',
    level: 'Beginner',
    rating: 4.8,
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cce?w=400&h=200&fit=crop',
    progress: 75,
    price: '$99',
    category: 'Frontend Development',
    tags: ['React', 'JavaScript', 'Frontend'],
    createdAt: '2024-01-15',
    updatedAt: '2024-02-20'
  },
  {
    id: 2,
    title: 'JavaScript Advanced',
    description: 'Deep dive into advanced JavaScript concepts and modern ES6+ features.',
    instructor: 'Sarah Johnson',
    students: 89,
    duration: '12 weeks',
    level: 'Advanced',
    rating: 4.9,
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=200&fit=crop',
    progress: 60,
    price: '$149',
    category: 'Programming',
    tags: ['JavaScript', 'ES6', 'Advanced'],
    createdAt: '2024-01-20',
    updatedAt: '2024-02-18'
  },
  {
    id: 3,
    title: 'CSS Mastery',
    description: 'Master CSS with advanced techniques, animations, and responsive design.',
    instructor: 'Mike Chen',
    students: 203,
    duration: '6 weeks',
    level: 'Intermediate',
    rating: 4.7,
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop',
    progress: 90,
    price: '$79',
    category: 'Frontend Development',
    tags: ['CSS', 'Styling', 'Responsive'],
    createdAt: '2024-01-10',
    updatedAt: '2024-02-15'
  },
  {
    id: 4,
    title: 'Node.js Backend Development',
    description: 'Build robust backend applications with Node.js and Express.',
    instructor: 'Emily Davis',
    students: 67,
    duration: '10 weeks',
    level: 'Intermediate',
    rating: 4.6,
    status: 'draft',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop',
    progress: 30,
    price: '$129',
    category: 'Backend Development',
    tags: ['Node.js', 'Express', 'Backend'],
    createdAt: '2024-02-01',
    updatedAt: '2024-02-10'
  },
  {
    id: 5,
    title: 'Python for Data Science',
    description: 'Learn Python programming for data analysis and machine learning.',
    instructor: 'Alex Rodriguez',
    students: 134,
    duration: '14 weeks',
    level: 'Beginner',
    rating: 4.8,
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=200&fit=crop',
    progress: 45,
    price: '$179',
    category: 'Data Science',
    tags: ['Python', 'Data Science', 'Machine Learning'],
    createdAt: '2024-01-25',
    updatedAt: '2024-02-12'
  },
  {
    id: 6,
    title: 'UI/UX Design Principles',
    description: 'Master the fundamentals of user interface and user experience design.',
    instructor: 'Lisa Wang',
    students: 98,
    duration: '8 weeks',
    level: 'Beginner',
    rating: 4.9,
    status: 'completed',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=200&fit=crop',
    progress: 100,
    price: '$89',
    category: 'Design',
    tags: ['UI/UX', 'Design', 'Figma'],
    createdAt: '2024-01-05',
    updatedAt: '2024-02-05'
  }
]

export const getCourseById = (id) => {
  return courses.find(course => course.id === parseInt(id))
}

export const getCoursesByCategory = (category) => {
  return courses.filter(course => course.category === category)
}

export const getCoursesByLevel = (level) => {
  return courses.filter(course => course.level === level)
}
