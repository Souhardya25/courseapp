import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeftIcon,
  PlayIcon,
  ClockIcon,
  UsersIcon,
  StarIcon,
  BookOpenIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  PlusIcon
} from '@heroicons/react/24/outline'

const CourseDetail = () => {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock course data - in a real app, this would come from an API
  const course = {
    id: parseInt(id),
    title: 'React Fundamentals',
    description: 'Learn the basics of React including components, state, and props. This comprehensive course will take you from beginner to intermediate level in React development.',
    instructor: {
      name: 'John Smith',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      bio: 'Senior React Developer with 8+ years of experience'
    },
    students: 156,
    duration: '8 weeks',
    level: 'Beginner',
    rating: 4.8,
    totalLessons: 24,
    completedLessons: 18,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cce?w=800&h=400&fit=crop',
    price: '$99',
    lastUpdated: '2 days ago',
    requirements: [
      'Basic knowledge of HTML, CSS, and JavaScript',
      'Node.js installed on your computer',
      'A code editor (VS Code recommended)'
    ],
    whatYoullLearn: [
      'React components and JSX syntax',
      'State management with useState and useEffect',
      'Props and component communication',
      'Event handling and forms',
      'React Router for navigation',
      'Building and deploying React apps'
    ]
  }

  const lessons = [
    {
      id: 1,
      title: 'Introduction to React',
      duration: '15:30',
      type: 'video',
      completed: true,
      description: 'Learn what React is and why it\'s popular for building user interfaces.'
    },
    {
      id: 2,
      title: 'Setting up your development environment',
      duration: '12:45',
      type: 'video',
      completed: true,
      description: 'Install Node.js, create a new React project, and set up your development environment.'
    },
    {
      id: 3,
      title: 'Understanding JSX',
      duration: '18:20',
      type: 'video',
      completed: true,
      description: 'Learn JSX syntax and how it differs from regular HTML.'
    },
    {
      id: 4,
      title: 'Your first React component',
      duration: '22:10',
      type: 'video',
      completed: false,
      description: 'Create your first React component and understand the component lifecycle.'
    },
    {
      id: 5,
      title: 'Props and component communication',
      duration: '25:15',
      type: 'video',
      completed: false,
      description: 'Learn how to pass data between components using props.'
    },
    {
      id: 6,
      title: 'State management with useState',
      duration: '20:30',
      type: 'video',
      completed: false,
      description: 'Understand React state and how to manage it with the useState hook.'
    },
    {
      id: 7,
      title: 'Assignment: Build a Todo App',
      duration: '45:00',
      type: 'assignment',
      completed: false,
      description: 'Apply what you\'ve learned by building a simple todo application.'
    }
  ]

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'lessons', name: 'Lessons' },
    { id: 'discussions', name: 'Discussions' },
    { id: 'resources', name: 'Resources' }
  ]

  const progressPercentage = Math.round((course.completedLessons / course.totalLessons) * 100)

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        to="/courses"
        className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeftIcon className="h-4 w-4 mr-1" />
        Back to Courses
      </Link>

      {/* Course Header */}
      <div className="card">
        <div className="aspect-w-16 aspect-h-9 mb-6">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
              <p className="mt-2 text-lg text-gray-600">{course.description}</p>
            </div>
            <div className="ml-6 flex-shrink-0">
              <span className="text-3xl font-bold text-gray-900">{course.price}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="h-8 w-8 rounded-full mr-2"
              />
              <span>By {course.instructor.name}</span>
            </div>
            <div className="flex items-center">
              <UsersIcon className="h-4 w-4 mr-1" />
              {course.students} students
            </div>
            <div className="flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              {course.duration}
            </div>
            <div className="flex items-center">
              <StarIcon className="h-4 w-4 mr-1 text-yellow-400" />
              {course.rating}
            </div>
            <div className="flex items-center">
              <BookOpenIcon className="h-4 w-4 mr-1" />
              {course.totalLessons} lessons
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{course.completedLessons}/{course.totalLessons} lessons completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500">{progressPercentage}% complete</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">What you'll learn</h3>
                <ul className="space-y-2">
                  {course.whatYoullLearn.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Requirements</h3>
                <ul className="space-y-2">
                  {course.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="h-2 w-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'lessons' && (
            <div className="space-y-4">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`card ${lesson.completed ? 'bg-green-50 border-green-200' : ''}`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {lesson.completed ? (
                        <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckIcon className="h-5 w-5 text-white" />
                        </div>
                      ) : (
                        <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">{index + 1}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-gray-900">{lesson.title}</h4>
                        <div className="flex items-center text-sm text-gray-500">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          {lesson.duration}
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{lesson.description}</p>
                      <div className="mt-2 flex items-center">
                        {lesson.type === 'video' ? (
                          <PlayIcon className="h-4 w-4 text-gray-400 mr-1" />
                        ) : (
                          <DocumentTextIcon className="h-4 w-4 text-gray-400 mr-1" />
                        )}
                        <span className="text-xs text-gray-500 capitalize">{lesson.type}</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <button className="btn-primary text-sm">
                        {lesson.completed ? 'Review' : 'Start'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'discussions' && (
            <div className="card">
              <div className="text-center py-12">
                <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No discussions yet</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Start a discussion to engage with other students.
                </p>
                <div className="mt-6">
                  <button className="btn-primary">
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Start Discussion
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Resources</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-sm font-medium text-gray-900">Course Syllabus</span>
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700">Download</button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-sm font-medium text-gray-900">Code Examples</span>
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700">Download</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructor</h3>
            <div className="flex items-start space-x-3">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="h-12 w-12 rounded-full"
              />
              <div>
                <h4 className="text-sm font-medium text-gray-900">{course.instructor.name}</h4>
                <p className="text-sm text-gray-500">{course.instructor.bio}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Lessons</span>
                <span className="text-sm font-medium">{course.totalLessons}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Duration</span>
                <span className="text-sm font-medium">{course.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Level</span>
                <span className="text-sm font-medium">{course.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Last Updated</span>
                <span className="text-sm font-medium">{course.lastUpdated}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper component for check icon
const CheckIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

export default CourseDetail
