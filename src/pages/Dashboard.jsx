import { 
  UsersIcon, 
  BookOpenIcon, 
  AcademicCapIcon, 
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

const Dashboard = () => {
  const stats = [
    {
      name: 'Total Students',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: UsersIcon,
    },
    {
      name: 'Active Courses',
      value: '24',
      change: '+3',
      changeType: 'positive',
      icon: BookOpenIcon,
    },
    {
      name: 'Completed Lessons',
      value: '8,456',
      change: '+18%',
      changeType: 'positive',
      icon: CheckCircleIcon,
    },
    {
      name: 'Average Score',
      value: '87%',
      change: '+5%',
      changeType: 'positive',
      icon: ChartBarIcon,
    },
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'enrollment',
      user: 'Sarah Johnson',
      course: 'React Fundamentals',
      time: '2 minutes ago',
    },
    {
      id: 2,
      type: 'completion',
      user: 'Mike Chen',
      course: 'JavaScript Advanced',
      time: '15 minutes ago',
    },
    {
      id: 3,
      type: 'assignment',
      user: 'Emily Davis',
      course: 'CSS Mastery',
      time: '1 hour ago',
    },
    {
      id: 4,
      type: 'enrollment',
      user: 'Alex Rodriguez',
      course: 'Node.js Backend',
      time: '2 hours ago',
    },
  ]

  const upcomingDeadlines = [
    {
      id: 1,
      title: 'JavaScript Project Submission',
      course: 'JavaScript Advanced',
      dueDate: 'Tomorrow',
      students: 24,
    },
    {
      id: 2,
      title: 'React Quiz',
      course: 'React Fundamentals',
      dueDate: 'In 3 days',
      students: 18,
    },
    {
      id: 3,
      title: 'CSS Assignment',
      course: 'CSS Mastery',
      dueDate: 'Next week',
      students: 32,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening with your courses today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="flow-root">
            <ul className="-mb-8">
              {recentActivity.map((activity, activityIdx) => (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== recentActivity.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                          activity.type === 'enrollment' 
                            ? 'bg-green-500' 
                            : activity.type === 'completion'
                            ? 'bg-blue-500'
                            : 'bg-yellow-500'
                        }`}>
                          {activity.type === 'enrollment' ? (
                            <UsersIcon className="h-4 w-4 text-white" />
                          ) : activity.type === 'completion' ? (
                            <CheckCircleIcon className="h-4 w-4 text-white" />
                          ) : (
                            <BookOpenIcon className="h-4 w-4 text-white" />
                          )}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-gray-500">
                            <span className="font-medium text-gray-900">{activity.user}</span>{' '}
                            {activity.type === 'enrollment' && 'enrolled in'}
                            {activity.type === 'completion' && 'completed'}
                            {activity.type === 'assignment' && 'submitted assignment for'}{' '}
                            <span className="font-medium text-gray-900">{activity.course}</span>
                          </p>
                        </div>
                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                          <time>{activity.time}</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Upcoming Deadlines</h3>
          <div className="space-y-4">
            {upcomingDeadlines.map((deadline) => (
              <div key={deadline.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{deadline.title}</h4>
                  <p className="text-sm text-gray-500">{deadline.course}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{deadline.dueDate}</p>
                  <p className="text-xs text-gray-500">{deadline.students} students</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <BookOpenIcon className="h-5 w-5 mr-2" />
            Create Course
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <UsersIcon className="h-5 w-5 mr-2" />
            Add Student
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <AcademicCapIcon className="h-5 w-5 mr-2" />
            Create Assignment
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <ChartBarIcon className="h-5 w-5 mr-2" />
            View Reports
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
