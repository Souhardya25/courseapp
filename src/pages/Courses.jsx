import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  PlusIcon, 
  MagnifyingGlassIcon,
  FunnelIcon,
  BookOpenIcon,
  UsersIcon,
  ClockIcon,
  StarIcon
} from '@heroicons/react/24/outline'

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const courses = [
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
    },
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || course.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800'
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'Advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and organize your course content
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="btn-primary flex items-center">
            <PlusIcon className="h-5 w-5 mr-2" />
            Create Course
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <select
            className="input-field"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="completed">Completed</option>
          </select>
          <button className="btn-secondary flex items-center">
            <FunnelIcon className="h-5 w-5 mr-2" />
            Filters
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <div key={course.id} className="card hover:shadow-lg transition-shadow duration-200">
            <div className="aspect-w-16 aspect-h-9 mb-4">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                  {course.title}
                </h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(course.status)}`}>
                  {course.status}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-2">
                {course.description}
              </p>
              
              <div className="flex items-center text-sm text-gray-500">
                <span>By {course.instructor}</span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <UsersIcon className="h-4 w-4 mr-1" />
                  {course.students} students
                </div>
                <div className="flex items-center">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  {course.duration}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
                <div className="flex items-center">
                  <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                  <span className="text-sm font-medium">{course.rating}</span>
                </div>
              </div>
              
              {course.status === 'active' && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              <div className="flex gap-2 pt-2">
                <Link
                  to={`/courses/${course.id}`}
                  className="flex-1 btn-primary text-center"
                >
                  View Details
                </Link>
                <button className="btn-secondary">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No courses found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  )
}

export default Courses
