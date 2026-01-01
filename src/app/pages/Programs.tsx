import { useState } from 'react';
import { Filter } from 'lucide-react';
import { courses, categories } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export function Programs() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { user, enrollInCourse } = useAuth();
  const navigate = useNavigate();

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  const handleEnroll = (courseId: string) => {
    if (!user) {
      navigate('/login');
      return;
    }
    enrollInCourse(courseId);
  };

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#fafaf9] via-white to-[#f8f6f3] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
          <p className="micro-label text-[#800000] mb-3 sm:mb-4 text-xs sm:text-sm">COURSE CATALOGUE</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4 sm:mb-6 leading-tight">
            Explore Our Programs
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl leading-relaxed">
            Discover courses designed to bridge the gap between academics and industry.
            Build real skills that matter in today's fast-paced world.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        {/* Category Filter */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <Filter className="h-5 w-5 text-gray-400" />
            <h2 className="text-gray-900 text-base sm:text-lg">Filter by Category</h2>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all duration-300 text-sm sm:text-base ${
                  selectedCategory === category
                    ? 'bg-[#800000] text-white shadow-md'
                    : 'card-secondary text-gray-700 hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 sm:mb-8">
          <p className="text-gray-600 text-sm sm:text-base">
            Showing <span className="font-semibold text-gray-900">{filteredCourses.length}</span> {filteredCourses.length === 1 ? 'course' : 'courses'}
            {selectedCategory !== 'All' && (
              <span> in <span className="font-semibold text-gray-900">{selectedCategory}</span></span>
            )}
          </p>
        </div>

        {/* Course Grid - Single column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} onEnroll={handleEnroll} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <div className="card-primary rounded-2xl p-12 max-w-md mx-auto">
              <p className="text-xl text-gray-600 mb-2">No courses found</p>
              <p className="text-gray-500">Try selecting a different category</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}