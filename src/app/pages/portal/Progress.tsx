import { useAuth } from '../../context/AuthContext';
import { courses } from '../../data/courses';
import { CheckCircle, Circle, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Progress() {
  const { user } = useAuth();

  if (!user) return null;

  const enrolledCourses = courses.filter((course) =>
    user.enrolledCourses.includes(course.id)
  );

  return (
    <div className="flex-1 bg-white">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-[#f5f1ed] to-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl text-[#800000] mb-4">My Courses</h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            View and manage all your enrolled courses.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {enrolledCourses.length > 0 ? (
          <div className="space-y-6">
            {enrolledCourses.map((course) => {
              const progress = user.courseProgress[course.id] || 0;
              const isCompleted = progress === 100;

              return (
                <div
                  key={course.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow p-6 lg:p-8"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl lg:text-2xl text-gray-900">{course.title}</h3>
                        {isCompleted && (
                          <CheckCircle className="h-6 w-6 lg:h-7 lg:w-7 text-green-600" />
                        )}
                      </div>
                      <p className="text-xs lg:text-sm text-[#800000] mb-2 uppercase tracking-widest">{course.category}</p>
                      <p className="text-sm lg:text-base text-gray-700 leading-relaxed mb-4">{course.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">Duration:</span>
                          <span>{course.duration}</span>
                        </div>
                        {course.instructor && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">Instructor:</span>
                            <span>{course.instructor}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">Level:</span>
                          <span>{course.level}</span>
                        </div>
                      </div>
                    </div>
                    <Link
                      to={`/portal/course/${course.id}`}
                      className="mt-4 lg:mt-0 lg:ml-6 px-6 py-2 bg-[#800000] text-white rounded-md hover:bg-[#a52a2a] transition-colors text-sm whitespace-nowrap self-start"
                    >
                      View Course
                    </Link>
                  </div>

                  {/* Topics Checklist */}
                  <div>
                    <p className="text-xs lg:text-sm uppercase tracking-widest text-gray-700 mb-4">Course Topics:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {course.topics.map((topic, index) => {
                        const topicProgress = (index + 1) * (100 / course.topics.length);
                        const isTopicCompleted = progress >= topicProgress;

                        return (
                          <div
                            key={index}
                            className="flex items-center gap-3 text-sm"
                          >
                            {isTopicCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                            ) : (
                              <Circle className="h-5 w-5 text-gray-400 flex-shrink-0" />
                            )}
                            <span
                              className={
                                isTopicCompleted ? 'text-gray-900' : 'text-gray-600'
                              }
                            >
                              {topic}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {isCompleted && (
                    <div className="flex items-center gap-3 text-green-600 bg-green-50 p-4 rounded-lg border border-green-200 mt-6">
                      <CheckCircle className="h-6 w-6" />
                      <span className="text-sm lg:text-base">Course completed!</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#f5f1ed] rounded-lg border border-[#800000]/20 p-12 lg:p-16 text-center">
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-[#800000]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="h-8 w-8 lg:h-10 lg:w-10 text-[#800000]" />
            </div>
            <h3 className="text-xl lg:text-2xl text-gray-900 mb-3">
              No Enrolled Courses Yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start learning by enrolling in courses from the catalog.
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
  );
}