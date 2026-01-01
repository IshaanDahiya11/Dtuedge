import { Target, Users, Lightbulb, Rocket, Award, TrendingUp, CheckCircle } from 'lucide-react';
const imgCampusImage2 = `${import.meta.env.BASE_URL}assets/DTU%20Campus%20-%20Learning%20Environment.png`;

export function About() {
  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#800000] via-[#a52a2a] to-[#800000] text-white py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="micro-label text-white/90 mb-6">OUR STORY</p>
            <h1 className="text-5xl md:text-6xl mb-8">About DTU EDGE</h1>
            <p className="text-2xl text-white/95 leading-relaxed">
              Bridging the gap between traditional education and industry demands through
              structured, outcome-focused learning.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="micro-label text-[#800000] mb-4">OUR MISSION</p>
              <h2 className="text-4xl text-gray-900 mb-8">
                Extending Education Beyond Classrooms
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  DTU EDGE exists to prepare students for a world that moves faster than
                  traditional syllabi. We provide a structured platform where students can
                  explore emerging domains, work on real-world problems, and develop the
                  interdisciplinary mindset essential for modern careers.
                </p>
                <p>
                  We are not here to replace formal education - we are here to extend it. To
                  add depth, context, and practical relevance to the foundation that academic
                  institutions provide.
                </p>
              </div>
            </div>

            <div className="card-primary rounded-2xl p-10">
              <div className="space-y-6">
                {[
                  { icon: Award, text: 'Industry-recognized certifications' },
                  { icon: Users, text: 'Expert faculty from academia and industry' },
                  { icon: TrendingUp, text: 'Career-focused skill development' },
                  { icon: CheckCircle, text: 'Practical, hands-on learning' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#800000]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-[#800000]" />
                    </div>
                    <p className="text-lg text-gray-700">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DTU Legacy Widget - Contained Frame */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Single Contained Widget Frame */}
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-lg">
            {/* Image Container with Text Overlay (Hero-Style) */}
            <div className="relative h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px]">
              {/* Image Layer */}
              <img
                src={imgCampusImage2}
                alt="DTU Campus - Learning Environment"
                className="w-full h-full object-cover object-center"
              />
              
              {/* Gradient Overlay - Only on Image Layer */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#800000]/40 via-transparent to-[#800000]/40"></div>
              
              {/* Text Over Image - Hero Style */}
              <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 lg:p-12">
                <div className="text-center text-white max-w-3xl">
                  <p className="micro-label text-white/95 mb-3 sm:mb-4 text-xs sm:text-sm">DTU LEGACY</p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 sm:mb-4 md:mb-6">
                    Eight Decades of Excellence
                  </h2>
                  <p className="text-base sm:text-lg md:text-xl text-white/95 leading-relaxed">
                    Building on DTU's rich tradition of shaping leaders, innovators, and problem-solvers
                  </p>
                </div>
              </div>
            </div>
            
            {/* Optional: Content Below Image - Clear Vertical Separation */}
            {/* Uncomment if you want descriptive text below the image
            <div className="p-6 sm:p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-white">
              <p className="text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
                Since 1941, Delhi Technological University has been at the forefront of engineering education in India, 
                fostering innovation and excellence across generations.
              </p>
            </div>
            */}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="micro-label text-[#800000] mb-4">OUR PHILOSOPHY</p>
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6">
              Core Pillars
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              The principles that guide our approach to education and skill development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: 'Depth Over Noise',
                description: 'In a world flooded with information, we focus on building deep understanding of core concepts rather than surface-level awareness of trending topics.'
              },
              {
                icon: Lightbulb,
                title: 'Fundamentals Over Trends',
                description: 'We teach principles and fundamentals that remain relevant across technology shifts, not just the flavor of the month.'
              },
              {
                icon: Users,
                title: 'Application Over Theory',
                description: 'Every concept is taught with real-world context, ensuring students can apply what they learn to solve actual problems.'
              },
              {
                icon: Rocket,
                title: 'Growth Over Grades',
                description: 'Success is measured by skill development and practical capability, not just test scores and completion rates.'
              }
            ].map((pillar, index) => (
              <div key={index} className="card-primary rounded-xl p-10 card-hover">
                <div className="w-16 h-16 bg-[#800000]/10 rounded-xl flex items-center justify-center mb-6">
                  <pillar.icon className="h-8 w-8 text-[#800000]" />
                </div>
                <h3 className="text-2xl text-gray-900 mb-4">{pillar.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '80+', label: 'Years of Excellence', sublabel: 'DTU Legacy' },
              { number: '6', label: 'Active Programs', sublabel: 'Specialized Courses' },
              { number: '17', label: 'Expert Faculty', sublabel: 'Industry & Academia' }
            ].map((stat, index) => (
              <div key={index} className="card-primary rounded-xl p-10 text-center card-hover">
                <div className="text-6xl font-bold text-[#800000] mb-4">{stat.number}</div>
                <div className="text-xl text-gray-900 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-[#800000] to-[#a52a2a] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="micro-label text-white/90 mb-6">OUR VISION</p>
          <h2 className="text-4xl md:text-5xl mb-8">
            Shaping Tomorrow's Leaders
          </h2>
          <p className="text-2xl text-white/95 leading-relaxed mb-8">
            We envision a future where every student has access to industry-relevant education 
            that complements their academic journey and prepares them for the challenges of 
            tomorrow's workplace.
          </p>
          <div className="rounded-xl p-8 bg-white/10 backdrop-blur-sm border border-white/20">
            <p className="text-lg text-white/90 leading-relaxed">
              By combining DTU's academic excellence with practical industry insights, 
              we're creating a generation of professionals who are not just job-ready, 
              but future-ready.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}