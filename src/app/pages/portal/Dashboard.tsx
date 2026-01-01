import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Award, Clock, Video, Bell, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { courses } from '../../data/courses';
import { CourseCard } from '../../components/CourseCard';

// Mock data for live lectures and updates
const upcomingLectures = [
  {
    id: 1,
    courseTitle: 'Web Development Bootcamp',
    topic: 'Introduction to React Hooks',
    date: 'Dec 20, 2024',
    time: '10:00 AM - 12:00 PM',
    instructor: 'Dr. Priya Sharma',
    meetingLink: '#',
  },
  {
    id: 2,
    courseTitle: 'Data Science Fundamentals',
    topic: 'Machine Learning Basics',
    date: 'Dec 21, 2024',
    time: '2:00 PM - 4:00 PM',
    instructor: 'Prof. Rajesh Kumar',
    meetingLink: '#',
  },
  {
    id: 3,
    courseTitle: 'Digital Marketing',
    topic: 'SEO Optimization Strategies',
    date: 'Dec 22, 2024',
    time: '11:00 AM - 1:00 PM',
    instructor: 'Dr. Anjali Mehta',
    meetingLink: '#',
  },
];

const courseUpdates = [
  {
    id: 1,
    courseTitle: 'Web Development Bootcamp',
    update: 'New assignment posted: Build a React Component Library',
    time: '2 hours ago',
    type: 'assignment',
  },
  {
    id: 2,
    courseTitle: 'Data Science Fundamentals',
    update: 'Quiz 3 results are now available',
    time: '5 hours ago',
    type: 'grade',
  },
  {
    id: 3,
    courseTitle: 'UI/UX Design Principles',
    update: 'New study material uploaded for Week 4',
    time: '1 day ago',
    type: 'material',
  },
  {
    id: 4,
    courseTitle: 'Digital Marketing',
    update: 'Reminder: Project submission deadline is Dec 25',
    time: '2 days ago',
    type: 'reminder',
  },
];

export function Dashboard() {
  const { user } = useAuth();

  if (!user) return null;

  const enrolledCourses = courses.filter((course) =>
    user.enrolledCourses.includes(course.id)
  );

  const completedCourses = enrolledCourses.filter(
    (course) => user.courseProgress[course.id] === 100
  ).length;

  const inProgressCourses = enrolledCourses.filter(
    (course) => user.courseProgress[course.id] > 0 && user.courseProgress[course.id] < 100
  ).length;

  return (
    <div className="flex-1 bg-white">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-[#800000] to-[#a52a2a] text-white">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <h1 className="text-4xl md:text-5xl mb-3">Welcome back, {user.name}!</h1>
          <p className="text-xl text-white/90">Here's your learning progress at a glance.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid - Removed Avg Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-20 mb-16">
          <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm uppercase tracking-widest text-gray-600">Enrolled Courses</span>
              <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-[#800000]" />
              </div>
            </div>
            <p className="text-4xl text-[#800000]">{enrolledCourses.length}</p>
          </div>

          <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm uppercase tracking-widest text-gray-600">In Progress</span>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-4xl text-gray-900">{inProgressCourses}</p>
          </div>

          <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm uppercase tracking-widest text-gray-600">Completed</span>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <p className="text-4xl text-gray-900">{completedCourses}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-[#f5f1ed] to-white rounded-lg border border-gray-200 p-8">
          <h3 className="text-2xl text-[#800000] mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/portal/progress"
              className="flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-200 hover:border-[#800000]/30 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-6 w-6 text-[#800000]" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">My Courses</h4>
                <p className="text-sm text-gray-600">View enrolled courses</p>
              </div>
            </Link>

            <Link
              to="/portal/courses"
              className="flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-200 hover:border-[#800000]/30 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-[#800000]" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Browse Courses</h4>
                <p className="text-sm text-gray-600">Explore available programs</p>
              </div>
            </Link>

            <Link
              to="/programs"
              className="flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-200 hover:border-[#800000]/30 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="h-6 w-6 text-[#800000]" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">All Programs</h4>
                <p className="text-sm text-gray-600">Discover more courses</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Two Column Layout for Live Lectures and Updates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Upcoming Live Lectures */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#800000] to-[#a52a2a] p-6 text-white">
              <div className="flex items-center gap-3">
                <Video className="h-6 w-6" />
                <h2 className="text-xl">Upcoming Live Lectures</h2>
              </div>
            </div>
            <div className="p-6">
              {upcomingLectures.length > 0 ? (
                <div className="space-y-4">
                  {upcomingLectures.map((lecture) => (
                    <div
                      key={lecture.id}
                      className="p-4 bg-gradient-to-br from-[#f5f1ed] to-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-gray-900">{lecture.topic}</h3>
                        <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-md border border-red-200">
                          Live
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{lecture.courseTitle}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{lecture.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{lecture.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-700">{lecture.instructor}</p>
                        <a
                          href={lecture.meetingLink}
                          className="px-4 py-2 bg-[#800000] text-white rounded-md hover:bg-[#a52a2a] transition-colors text-sm"
                        >
                          Join
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No upcoming lectures scheduled</p>
                </div>
              )}
            </div>
          </div>

          {/* Course Updates */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#800000] to-[#a52a2a] p-6 text-white">
              <div className="flex items-center gap-3">
                <Bell className="h-6 w-6" />
                <h2 className="text-xl">Course Updates</h2>
              </div>
            </div>
            <div className="p-6">
              {courseUpdates.length > 0 ? (
                <div className="space-y-4">
                  {courseUpdates.map((update) => (
                    <div
                      key={update.id}
                      className="p-4 bg-gradient-to-br from-[#f5f1ed] to-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          update.type === 'assignment' ? 'bg-blue-500' :
                          update.type === 'grade' ? 'bg-green-500' :
                          update.type === 'material' ? 'bg-purple-500' :
                          'bg-orange-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-1">{update.update}</p>
                          <p className="text-xs text-gray-500">{update.courseTitle}</p>
                          <p className="text-xs text-gray-400 mt-1">{update.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No new updates</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* My Courses Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl text-[#800000]">My Courses</h2>
            <Link
              to="/portal/courses"
              className="text-[#800000] hover:text-[#a52a2a] transition-colors text-sm tracking-wide underline"
            >
              Browse All Courses →
            </Link>
          </div>

          {enrolledCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="bg-[#f5f1ed] rounded-lg border border-[#800000]/20 p-16 text-center">
              <div className="w-20 h-20 bg-[#800000]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-10 w-10 text-[#800000]" />
              </div>
              <h3 className="text-2xl text-gray-900 mb-3">
                Start Your Learning Journey
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                You haven't enrolled in any courses yet. Browse our catalog and start building the skills you need.
              </p>
              <Link
                to="/portal/courses"
                className="inline-block px-8 py-3 bg-[#800000] text-white rounded-md hover:bg-[#a52a2a] transition-colors text-sm tracking-wide"
              >
                Browse Courses
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}