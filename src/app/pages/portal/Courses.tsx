import { useState } from 'react';
import { courses, categories } from '../../data/courses';
import { CourseCard } from '../../components/CourseCard';
import { useAuth } from '../../context/AuthContext';

export function PortalCourses() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { enrollInCourse } = useAuth();

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <div className="flex-1 bg-white">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-[#f5f1ed] to-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <h1 className="text-4xl md:text-5xl text-[#800000] mb-4">Course Catalog</h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Explore and enroll in courses to expand your skillset.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Category Filter */}
        <div className="mb-12">
          <h2 className="text-gray-900 mb-6 text-xl">Filter by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-md transition-all ${
                  selectedCategory === category
                    ? 'bg-[#800000] text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-[#800000] hover:text-[#800000]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={enrollInCourse}
            />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No courses found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}