import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Users,
  Award,
  TrendingUp,
} from "lucide-react";
import { useState, useEffect } from "react";
const ASSET_BASE = `${import.meta.env.BASE_URL}assets/`;

// NOTE: DTU Campus 1.png is a tiny placeholder in this repo; use a real image.
const imgHomePageImage = `${ASSET_BASE}DTU%20Campus%202.png`;
const imgStudentsStudyingInOpen = `${ASSET_BASE}Campus%20Grounds.png`;
const imgCampusImage1 = `${ASSET_BASE}HOME%20PAGE%20IMAGE.png`;
const imgCampusImage2 = `${ASSET_BASE}DTU%20Campus%20-%20Learning%20Environment.png`;
const imgCampusImage3 = `${ASSET_BASE}Campus%20Grounds.png`;
const imgStudentsStudyingInClass = `${ASSET_BASE}Modern%20Classrooms.png`;
const imgLibraryImage = `${ASSET_BASE}DTU%20Library%20-%20Research%20Hub.png`;
// NOTE: DTU Campus 4.png is a tiny placeholder in this repo; use a real image.
const imgCampusImage5 = `${ASSET_BASE}Modern%20Classrooms.png`;

// Company logos for Placement Partners section
const imgLogoGoldmanSachs = `${ASSET_BASE}Goldman%20Sachs.png`;
const imgLogoOracle = `${ASSET_BASE}Oracle.png`;
const imgLogoMicrosoft = `${ASSET_BASE}Microsoft.png`;
const imgLogoApple = `${ASSET_BASE}Apple.png`;
const imgLogoIBM = `${ASSET_BASE}IBM.png`;

export function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Hero background images
  const heroImages = [
    imgHomePageImage,
    imgCampusImage2,
    imgLibraryImage,
    imgCampusImage5,
  ];

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prev) => (prev + 1) % heroImages.length,
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-12 py-4 sm:py-8 bg-[#fafaf9]">
        <div className="max-w-[1600px] mx-auto">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-sm">
            {/* Multi-Image Background System */}
            <div className="relative">
              {/* Background Images with Crossfade - Desktop-First Responsive Heights */}
              <div className="relative h-[500px] md:h-[85vh] md:min-h-[600px] md:max-h-[800px] w-full">
                {heroImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-[2000ms] ease-in-out ${
                      index === currentImageIndex
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                    style={{ pointerEvents: index === currentImageIndex ? 'auto' : 'none' }}
                  >
                    <img
                      src={image}
                      alt={`DTU Campus ${index + 1}`}
                      className="w-full h-full object-cover object-center"
                      loading={index === 0 ? "eager" : "lazy"}
                      style={{
                        objectFit: 'cover',
                        objectPosition: 'center',
                        width: '100%',
                        height: '100%',
                        display: 'block'
                      }}
                    />
                  </div>
                ))}

                {/* Stronger Overlays for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"></div>
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Text-Safe Zone Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8 lg:p-16">
                  {/* Top Context Label */}
                  <div className="hero-fade-1">
                    <span className="inline-block text-white/95 text-xs sm:text-sm font-medium tracking-wider">
                      DTU EDGE
                    </span>
                  </div>

                  {/* Bottom Content - Editorial Layout */}
                  <div className="max-w-4xl">
                    <div className="hero-fade-2">
                      <p className="micro-label text-white/95 mb-4 sm:mb-6 text-xs sm:text-sm">
                        DELHI TECHNOLOGICAL UNIVERSITY
                      </p>
                    </div>

                    <h1 className="hero-fade-3 text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-white mb-4 sm:mb-6 leading-[1.1] max-w-3xl">
                      Expanding the
                      <br />
                      Boundaries of
                      <br />
                      Digital Learning
                    </h1>

                    <div className="hero-fade-4">
                      <p className="text-base sm:text-lg lg:text-xl text-white/95 max-w-2xl leading-relaxed mb-6 sm:mb-10">
                        Industry-relevant education
                        complementing eight decades of academic
                        excellence.
                      </p>
                    </div>

                    <div className="hero-fade-5 flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <Link
                        to="/programs"
                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg group text-sm sm:text-base"
                      >
                        <span>Explore Programs</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link
                        to="/about"
                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-white/90 text-white rounded-lg hover:bg-white/10 backdrop-blur-sm transition-all duration-300 text-sm sm:text-base"
                      >
                        <span className="hidden sm:inline">Learn More About DTU EDGE</span>
                        <span className="sm:hidden">About DTU EDGE</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Navigation Indicators - Bottom Right */}
                <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 lg:bottom-16 lg:right-16 flex gap-2 hero-fade-6">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setCurrentImageIndex(index)
                      }
                      className={`h-1 rounded-full transition-all duration-500 ${
                        index === currentImageIndex
                          ? "w-8 sm:w-12 bg-white"
                          : "w-6 sm:w-8 bg-white/40"
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <span className="sr-only">
                        Image {index + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="micro-label text-[#800000] mb-3 sm:mb-4">
              WHAT WE DO
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 max-w-3xl mb-4 sm:mb-6 leading-tight">
              Bridging Academia and Industry Excellence
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl leading-relaxed">
              DTU EDGE delivers specialized programs that
              combine academic rigor with practical industry
              applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Card 1 */}
            <div className="card-primary rounded-xl p-6 sm:p-8 card-hover">
              <div className="w-12 h-12 rounded-lg bg-[#800000]/10 flex items-center justify-center mb-4 sm:mb-6">
                <BookOpen className="h-6 w-6 text-[#800000]" />
              </div>
              <h3 className="text-lg sm:text-xl text-gray-900 mb-2 sm:mb-3">
                Industry-Aligned Programs
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Courses designed with input from leading
                companies to ensure real-world relevance.
              </p>
            </div>

            {/* Card 2 */}
            <div className="card-primary rounded-xl p-6 sm:p-8 card-hover">
              <div className="w-12 h-12 rounded-lg bg-[#800000]/10 flex items-center justify-center mb-4 sm:mb-6">
                <Users className="h-6 w-6 text-[#800000]" />
              </div>
              <h3 className="text-lg sm:text-xl text-gray-900 mb-2 sm:mb-3">
                Expert Faculty
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Learn from distinguished professors and industry
                practitioners with deep domain expertise.
              </p>
            </div>

            {/* Card 3 */}
            <div className="card-primary rounded-xl p-6 sm:p-8 card-hover">
              <div className="w-12 h-12 rounded-lg bg-[#800000]/10 flex items-center justify-center mb-4 sm:mb-6">
                <Award className="h-6 w-6 text-[#800000]" />
              </div>
              <h3 className="text-lg sm:text-xl text-gray-900 mb-2 sm:mb-3">
                Recognized Certifications
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Earn credentials that are valued by employers
                across industries.
              </p>
            </div>

            {/* Card 4 */}
            <div className="card-primary rounded-xl p-6 sm:p-8 card-hover">
              <div className="w-12 h-12 rounded-lg bg-[#800000]/10 flex items-center justify-center mb-4 sm:mb-6">
                <TrendingUp className="h-6 w-6 text-[#800000]" />
              </div>
              <h3 className="text-lg sm:text-xl text-gray-900 mb-2 sm:mb-3">
                Career Growth
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                Develop skills that accelerate your professional
                development and open new opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs at a Glance */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="micro-label text-[#800000] mb-3 sm:mb-4">
              PROGRAMS AT A GLANCE
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 max-w-3xl leading-tight">
              Discover Our Course Offerings
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Featured Program - Full width on mobile, 2 columns on desktop */}
            <div className="lg:col-span-2 rounded-xl sm:rounded-2xl overflow-hidden card-hover group relative min-h-[420px] sm:min-h-[480px] bg-black">
              {/* Full-bleed background image */}
              <img
                src={imgCampusImage1}
                alt="Programming Courses"
                className="absolute inset-0 w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 sm:from-black/75 sm:via-black/40 sm:to-black/20"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent sm:from-black/30"></div>

              {/* Content overlay */}
              <div className="relative h-full flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                <p className="micro-label text-white/95 mb-2 sm:mb-3 text-xs sm:text-sm">
                  FEATURED TRACK
                </p>
                <h3 className="text-2xl sm:text-3xl text-white mb-3 sm:mb-4">
                  Programming Fundamentals
                </h3>
                <p className="text-white/95 text-base sm:text-lg mb-5 sm:mb-6 max-w-xl leading-relaxed">
                  Master Python, MATLAB, R, C, and Java with
                  comprehensive 42-hour courses designed to
                  build strong programming foundations.
                </p>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors group/link w-fit text-sm sm:text-base"
                >
                  <span className="border-b border-white/50">
                    Explore Courses
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Secondary Programs */}
            <div className="space-y-6 sm:space-y-8">
              <div className="card-primary rounded-xl p-6 sm:p-8 card-hover">
                <p className="micro-label text-[#800000] mb-2 sm:mb-3 text-xs sm:text-sm">
                  PROFESSIONAL DEVELOPMENT
                </p>
                <h3 className="text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4">
                  Soft Skills & Placement Readiness
                </h3>
                <p className="text-gray-600 mb-5 sm:mb-6 leading-relaxed text-sm sm:text-base">
                  25-hour comprehensive program covering
                  communication, leadership, and interview
                  skills.
                </p>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 text-[#800000] hover:text-[#a52a2a] transition-colors group/link text-sm sm:text-base"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>

              <div className="card-secondary rounded-xl p-6 sm:p-8 card-hover bg-[#800000]/5">
                <div className="text-4xl sm:text-5xl font-bold text-[#800000] mb-2">
                  6
                </div>
                <p className="text-base sm:text-lg text-gray-900 mb-2">
                  Active Programs
                </p>
                <p className="text-sm text-gray-600">
                  From beginner programming to advanced
                  professional development
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Showcase */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="micro-label text-[#800000] mb-3 sm:mb-4">
              OUR CAMPUS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 max-w-3xl mb-4 sm:mb-6 leading-tight">
              World-Class Learning Infrastructure
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl leading-relaxed">
              State-of-the-art facilities designed to support
              collaborative learning and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Dominant Image - Full width on mobile */}
            <div className="lg:col-span-7 relative rounded-xl sm:rounded-2xl overflow-hidden group card-hover h-80 sm:h-96 lg:h-[500px]">
              <img
                src={imgLibraryImage}
                alt="DTU Library - Research Hub"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                <p className="micro-label text-white/95 mb-1 sm:mb-2 text-xs sm:text-sm">
                  LEARNING SPACE
                </p>
                <h3 className="text-xl sm:text-2xl text-white mb-1 sm:mb-2">
                  Central Library & Research Hub
                </h3>
                <p className="text-white/95 leading-relaxed text-sm sm:text-base">
                  24/7 access to digital resources,
                  collaborative spaces, and quiet study zones
                </p>
              </div>
            </div>

            {/* Supporting Images - Stack on mobile */}
            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden group card-hover h-52 sm:h-60">
                <img
                  src={imgStudentsStudyingInClass}
                  alt="Modern Classrooms"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="micro-label text-white/95 mb-1 text-xs sm:text-sm">
                    CLASSROOM
                  </p>
                  <h4 className="text-lg sm:text-xl text-white">
                    Smart Learning Environments
                  </h4>
                </div>
              </div>

              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden group card-hover h-48 sm:h-52 lg:h-[220px]">
                <img
                  src={imgCampusImage3}
                  alt="Campus Grounds"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="micro-label text-white/95 mb-1 text-xs sm:text-sm">
                    CAMPUS LIFE
                  </p>
                  <h4 className="text-lg sm:text-xl text-white">
                    Inspiring Spaces
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Recruiters / Placement Partners */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="micro-label text-[#800000] mb-3 sm:mb-4">
              PLACEMENT PARTNERS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4 sm:mb-6 leading-tight">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Our graduates are recruited by top global
              organizations
            </p>
          </div>

          {/* Horizontal Scrolling Logo Rail */}
          <div className="relative overflow-hidden">
            <div 
              className="flex items-center gap-16 animate-scroll-logos hover:pause-animation"
              style={{
                width: 'fit-content',
              }}
            >
              {/* Logo array with duplicates for seamless loop */}
              {[
                {
                  name: "Microsoft",
                  logo: imgLogoMicrosoft,
                },
                {
                  name: "Apple",
                  logo: imgLogoApple,
                },
                {
                  name: "Goldman Sachs",
                  logo: imgLogoGoldmanSachs,
                },
                {
                  name: "Oracle",
                  logo: imgLogoOracle,
                },
                {
                  name: "IBM",
                  logo: imgLogoIBM,
                },
                {
                  name: "Microsoft",
                  logo: imgLogoMicrosoft,
                },
                {
                  name: "Apple",
                  logo: imgLogoApple,
                },
                {
                  name: "Goldman Sachs",
                  logo: imgLogoGoldmanSachs,
                },
                {
                  name: "Oracle",
                  logo: imgLogoOracle,
                },
                {
                  name: "IBM",
                  logo: imgLogoIBM,
                },
                {
                  name: "Microsoft",
                  logo: imgLogoMicrosoft,
                },
                {
                  name: "Apple",
                  logo: imgLogoApple,
                },
                {
                  name: "Goldman Sachs",
                  logo: imgLogoGoldmanSachs,
                },
                {
                  name: "Oracle",
                  logo: imgLogoOracle,
                },
                {
                  name: "IBM",
                  logo: imgLogoIBM,
                },
              ].map((company, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center flex-shrink-0 h-16 sm:h-20"
                  style={{ width: '180px' }}
                >
                  <img
                    src={company.logo}
                    alt={`${company.name}`}
                    className="max-w-full max-h-full w-auto h-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                    style={{
                      maxHeight: '60px',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-[#800000] to-[#a52a2a]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 leading-tight">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 sm:mb-10 leading-relaxed px-4">
            Explore our programs and take the first step toward
            industry-ready skills
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Link
              to="/programs"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-[#800000] rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-lg text-sm sm:text-base"
            >
              <span>Browse All Programs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-[#800000] transition-all duration-300 text-sm sm:text-base"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}