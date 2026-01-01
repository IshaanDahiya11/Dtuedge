import { Clock, BookOpen, Award, ArrowRight } from 'lucide-react';
import { Course } from '../data/courses';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
}

export function CourseCard({ course, onEnroll }: CourseCardProps) {
  const { isEnrolled } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const enrolled = isEnrolled(course.id);

  // Determine if we're in the portal or public view
  const isPortalView = location.pathname.startsWith('/portal');
  const courseDetailPath = isPortalView ? `/portal/course/${course.id}` : `/course/${course.id}`;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-50 text-green-700 border-green-200/50';
      case 'Intermediate':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200/50';
      case 'Advanced':
        return 'bg-red-50 text-red-700 border-red-200/50';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200/50';
    }
  };

  return (
    <div
      className="card-primary rounded-xl overflow-hidden card-hover cursor-pointer group"
      onClick={() => navigate(courseDetailPath)}
    >
      <div className="p-5 sm:p-6 lg:p-8">
        <div className="flex items-start justify-between gap-2 mb-4 sm:mb-5">
          <span className="micro-label text-[#800000] px-2.5 sm:px-3 py-1.5 rounded-md bg-[#800000]/5 border border-[#800000]/10 text-xs whitespace-nowrap">
            {course.category}
          </span>
          <span className={`text-xs px-2.5 sm:px-3 py-1.5 rounded-md border whitespace-nowrap ${getLevelColor(course.level)}`}>
            {course.level}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4 group-hover:text-[#800000] transition-colors leading-tight">
          {course.title}
        </h3>
        
        <p className="text-gray-600 mb-5 sm:mb-6 line-clamp-2 leading-relaxed text-sm sm:text-base">
          {course.description}
        </p>

        <div className="flex items-center gap-4 sm:gap-6 mb-5 sm:mb-6 text-xs sm:text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap">{course.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap">{course.topics.length} topics</span>
          </div>
        </div>

        {course.instructor && (
          <div className="flex items-center gap-2 mb-5 sm:mb-6 pb-5 sm:pb-6 border-b border-gray-100">
            <Award className="h-4 w-4 text-[#800000] shrink-0" />
            <span className="text-sm text-gray-700 truncate">{course.instructor}</span>
          </div>
        )}

        {onEnroll && (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(courseDetailPath);
              }}
              className="flex-1 py-3 px-4 rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2 text-sm sm:text-base touch-manipulation border-2 border-[#800000] text-[#800000] hover:bg-[#800000]/5"
            >
              <span>Explore</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEnroll(course.id);
              }}
              disabled={enrolled}
              className={`flex-1 py-3 px-4 rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2 text-sm sm:text-base touch-manipulation ${
                enrolled
                  ? 'bg-gray-50 text-gray-500 cursor-not-allowed border border-gray-200'
                  : 'bg-[#800000] text-white active:bg-[#a52a2a] hover:shadow-md'
              }`}
            >
              <span>{enrolled ? 'Enrolled' : 'Enroll Now'}</span>
              {!enrolled && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        )}

        {!onEnroll && (
          <div className="inline-flex items-center gap-2 text-[#800000] group-hover:text-[#a52a2a] transition-colors">
            <span className="text-sm">View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        )}
      </div>
    </div>
  );
}