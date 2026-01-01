import { useParams, useNavigate, Link } from 'react-router-dom';
import { courses } from '../../data/courses';
import { useAuth } from '../../context/AuthContext';
import {
  Clock,
  Calendar,
  ExternalLink,
  User,
  Users,
  MapPin,
  CheckCircle,
  Heart,
  Share2,
  Link as LinkIcon,
  CalendarClock,
  Award,
  BookOpen,
  GraduationCap,
  ArrowLeft,
} from 'lucide-react';
import { useState } from 'react';

// Course gallery images
const courseImages = [
  'https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2xhc3Nyb29tJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzY2MDMyOTc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjYwMzgzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NjYwNjcyNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1600903308878-bf5e554ab841?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW1wdXMlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjYwNjU4NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
];

export function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isEnrolled, enrollInCourse } = useAuth();
  const [activeTab, setActiveTab] = useState<'details' | 'dates' | 'reviews' | 'faqs'>(
    'details'
  );

  const course = courses.find((c) => c.id === id);

  // Determine if we're in the portal or public view
  const isPortalView = window.location.pathname.startsWith('/portal');
  const backPath = isPortalView ? '/portal/courses' : '/programs';
  const backLabel = isPortalView ? 'Back to Courses' : 'Back to Programs';

  if (!course) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-gray-900 mb-4">Course not found</h2>
          <button
            onClick={() => navigate(backPath)}
            className="px-6 py-2 bg-[#800000] text-white rounded-md hover:bg-[#a52a2a]"
          >
            {backLabel}
          </button>
        </div>
      </div>
    );
  }

  const enrolled = user ? isEnrolled(course.id) : false;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'Advanced':
        return 'bg-red-100 text-red-700 border border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-[#f5f1ed] to-white">
      {/* Back Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <button
            onClick={() => navigate(backPath)}
            className="flex items-center gap-2 text-gray-700 hover:text-[#800000] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Course Header */}
              <div className="p-8 border-b border-gray-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-[#800000] rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl text-gray-900 mb-2">{course.title}</h1>
                    <p className="text-gray-600">{course.university || 'Delhi Technological University'}</p>
                  </div>
                </div>

                {/* Meta Information */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Updated On: {course.updatedOn || 'Recently'}</span>
                  </div>
                  {course.officialWebsite && (
                    <a
                      href={course.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#800000] hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Official Website</span>
                    </a>
                  )}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {course.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs rounded-md bg-gray-100 text-gray-700 border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className={`px-3 py-1 text-xs rounded-md ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex gap-1 px-8">
                  {[
                    { id: 'details', label: 'Details' },
                    { id: 'dates', label: 'Dates & Deadlines' },
                    { id: 'reviews', label: 'Reviews' },
                    { id: 'faqs', label: 'FAQs & Discussions' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-4 py-3 text-sm transition-colors border-b-2 ${
                        activeTab === tab.id
                          ? 'border-[#800000] text-[#800000]'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeTab === 'details' && (
                  <div className="space-y-8">
                    {/* Overview */}
                    <div>
                      <h2 className="text-xl text-gray-900 mb-4 border-l-4 border-[#800000] pl-4">
                        Course Overview
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        {course.longDescription || course.description}
                      </p>
                    </div>

                    {/* Prerequisites */}
                    {course.prerequisites && course.prerequisites.length > 0 && (
                      <div>
                        <h2 className="text-xl text-gray-900 mb-4 border-l-4 border-[#800000] pl-4">
                          Prerequisites
                        </h2>
                        <ul className="space-y-2">
                          {course.prerequisites.map((prereq, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700">
                              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span>{prereq}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Instructions */}
                    {course.instructions && course.instructions.length > 0 && (
                      <div>
                        <h2 className="text-xl text-gray-900 mb-4 border-l-4 border-[#800000] pl-4">
                          Instructions
                        </h2>
                        <ul className="space-y-2">
                          {course.instructions.map((instruction, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700">
                              <span className="text-[#800000] font-medium">•</span>
                              <span>{instruction}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Learning Outcomes */}
                    {course.learningOutcomes && course.learningOutcomes.length > 0 && (
                      <div>
                        <h2 className="text-xl text-gray-900 mb-4 border-l-4 border-[#800000] pl-4">
                          What You'll Learn
                        </h2>
                        <ul className="space-y-2">
                          {course.learningOutcomes.map((outcome, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700">
                              <CheckCircle className="h-5 w-5 text-[#800000] flex-shrink-0 mt-0.5" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Topics Covered */}
                    <div>
                      <h2 className="text-xl text-gray-900 mb-4 border-l-4 border-[#800000] pl-4">
                        Topics Covered
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {course.topics.map((topic, index) => (
                          <span
                            key={index}
                            className="px-4 py-2 bg-[#800000]/5 text-[#800000] rounded-md border border-[#800000]/20 text-sm"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'dates' && (
                  <div>
                    <h2 className="text-xl text-gray-900 mb-6 border-l-4 border-[#800000] pl-4">
                      Important Dates & Deadlines
                    </h2>
                    {course.importantDates && course.importantDates.length > 0 ? (
                      <div className="space-y-4">
                        {course.importantDates.map((date, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <CalendarClock className="h-5 w-5 text-[#800000] mt-0.5" />
                            <div>
                              <h3 className="text-gray-900 mb-1">{date.label}</h3>
                              <p className="text-gray-600 text-sm">{date.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600">No important dates available at this time.</p>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    <h2 className="text-xl text-gray-900 mb-6 border-l-4 border-[#800000] pl-4">
                      Student Reviews
                    </h2>
                    <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
                      <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Reviews will be available once students complete the course.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'faqs' && (
                  <div>
                    <h2 className="text-xl text-gray-900 mb-6 border-l-4 border-[#800000] pl-4">
                      FAQs & Discussions
                    </h2>
                    <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-gray-600">Discussion forum coming soon.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar - Right Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* FACULTY INFORMATION - MOST PROMINENT */}
              {course.facultyDetails && (
                <div className="bg-white rounded-lg shadow-md border-2 border-[#800000]/20 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#800000] to-[#a52a2a] p-6 text-white">
                    <h2 className="text-xl mb-1">Course Instructor</h2>
                    <p className="text-sm text-white/80">Expert Faculty</p>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#800000] to-[#a52a2a] rounded-full flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl text-gray-900 mb-1">{course.facultyDetails.name}</h3>
                        <p className="text-sm text-gray-600">{course.facultyDetails.designation}</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Areas of Expertise</p>
                      <div className="flex flex-wrap gap-2">
                        {course.facultyDetails.expertise.map((area, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 bg-[#800000]/10 text-[#800000] rounded-md text-sm border border-[#800000]/30"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CAMPUS AVAILABILITY - PROMINENT */}
              {course.campusAvailability && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-[#800000]" />
                    Campus Availability
                  </h3>
                  <div className="space-y-3">
                    <div className={`px-4 py-3 rounded-lg ${
                      course.campusAvailability.available 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-orange-50 border border-orange-200'
                    }`}>
                      <p className="text-sm text-gray-900">
                        {course.campusAvailability.available
                          ? '✓ Available on Campus'
                          : 'Online Only'}
                      </p>
                    </div>
                    {course.campusAvailability.locations && (
                      <ul className="space-y-2 mt-3">
                        {course.campusAvailability.locations.map((location, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#800000] rounded-full"></span>
                            {location}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

              {/* Registration Card with Course Info */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  {/* Register Button */}
                  {user ? (
                    <button
                      onClick={() => enrollInCourse(course.id)}
                      disabled={enrolled}
                      className={`w-full py-3 px-4 rounded-md transition-all mb-6 ${
                        enrolled
                          ? 'bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-300'
                          : 'bg-[#800000] text-white hover:bg-[#a52a2a] shadow-md hover:shadow-lg'
                      }`}
                    >
                      {enrolled ? 'Already Enrolled' : 'Enroll Now'}
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate('/login')}
                      className="w-full py-3 px-4 rounded-md bg-[#800000] text-white hover:bg-[#a52a2a] shadow-md hover:shadow-lg transition-all mb-6"
                    >
                      Login to Enroll
                    </button>
                  )}

                  {/* Course Info */}
                  <div className="space-y-4 text-sm">
                    {course.batchSize && (
                      <div className="flex items-start gap-3">
                        <Users className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">
                            Batch Size
                          </p>
                          <p className="text-gray-900">{course.batchSize}</p>
                        </div>
                      </div>
                    )}

                    {course.registrationDeadline && (
                      <div className="flex items-start gap-3">
                        <CalendarClock className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">
                            Registration Deadline
                          </p>
                          <p className="text-gray-900">{course.registrationDeadline}</p>
                        </div>
                      </div>
                    )}

                    {/* Price - Subtle and at the bottom */}
                    {course.price && (
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 uppercase tracking-wide">Course Fee</span>
                          <p className="text-lg text-gray-700">₹ {course.price.toLocaleString()}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Related Courses */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-900 mb-4">Related Courses</h3>
                <div className="space-y-3">
                  {courses
                    .filter((c) => c.category === course.category && c.id !== course.id)
                    .slice(0, 3)
                    .map((relatedCourse) => (
                      <Link
                        key={relatedCourse.id}
                        to={isPortalView ? `/portal/course/${relatedCourse.id}` : `/course/${relatedCourse.id}`}
                        className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                      >
                        <p className="text-sm text-gray-900 mb-1">{relatedCourse.title}</p>
                        {relatedCourse.instructor && (
                          <p className="text-xs text-gray-600">{relatedCourse.instructor}</p>
                        )}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}