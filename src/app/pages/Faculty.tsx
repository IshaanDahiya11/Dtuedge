import React from 'react';
import { Mail, ChevronDown, ChevronUp } from 'lucide-react';

const facultyAvatar = `${import.meta.env.BASE_URL}assets/user.png`;

// Faculty data - DTU EDGE
const facultyMembers = [
  {
    id: 1,
    name: 'Dr. Dhirendra Kumar',
    designation: 'Assistant Professor, Applied Mathematics',
    department: 'Applied Mathematics',
    emoji: '📐',
    expertise: ['Medical Image Segmentation', 'Signal Processing', 'Image Classification'],
    email: 'dhirendra.kumar@dtu.ac.in',
    bio: 'Dr. Dhirendra Kumar specializes in medical image segmentation and signal processing, applying advanced mathematical techniques to solve complex problems in healthcare imaging. His research focuses on developing innovative algorithms for accurate image classification and analysis.',
  },
  {
    id: 2,
    name: 'Dr. Anshul Arora',
    designation: 'Assistant Professor, Applied Mathematics',
    department: 'Applied Mathematics',
    emoji: '🔢',
    expertise: ['Android Security', 'Network Security', 'Malware Detection'],
    email: 'anshul.arora@dtu.ac.in',
    bio: 'Dr. Anshul Arora is an expert in cybersecurity with a focus on Android security and malware detection. His work combines mathematical modeling with practical security solutions to protect mobile platforms and networks from emerging threats.',
  },
  {
    id: 3,
    name: 'Dr. Anurag Goel',
    designation: 'Assistant Professor, Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    emoji: '💻',
    expertise: ['Deep Learning', 'Image Processing', 'Graph Networks', 'AI For Social Good', 'Computational Creativity'],
    email: 'anurag.goel@dtu.ac.in',
    bio: 'Dr. Anurag Goel is passionate about leveraging AI for social impact. His research spans deep learning, image processing, and graph neural networks, with a particular emphasis on computational creativity and developing AI solutions that benefit society.',
  },
  {
    id: 4,
    name: 'Dr. Kavinder Singh',
    designation: 'Assistant Professor, Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    emoji: '🖥️',
    expertise: ['Image Processing', 'Computer Vision', 'Machine Learning', 'Deep Learning', 'Pattern Recognition', 'Natural Language Processing'],
    email: 'kavinder.singh@dtu.ac.in',
    bio: 'Dr. Kavinder Singh brings extensive expertise in computer vision and machine learning. His research interests include pattern recognition and natural language processing, developing intelligent systems that can understand and interpret visual and textual data.',
  },
  {
    id: 5,
    name: 'Dr. Shweta Meena',
    designation: 'Assistant Professor, Software Engineering',
    department: 'Software Engineering',
    emoji: '⚙️',
    expertise: ['Software Engineering', 'Software Testing', 'Software Quality and Metrics', 'Empirical Software Engineering', 'Data Analytics', 'Healthcare Data Analytics'],
    email: 'shweta.meena@dtu.ac.in',
    bio: 'Dr. Shweta Meena specializes in software quality assurance and empirical software engineering. Her work in healthcare data analytics combines software engineering principles with data science to improve software quality and healthcare outcomes.',
  },
  {
    id: 6,
    name: 'Prof. Pradeep Kumar Suri',
    designation: 'Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '💼',
    expertise: ['E-Governance Planning and Implementation', 'IT/IS Management', 'Business Analytics', 'Project Management', 'ICT in Agriculture'],
    email: 'pradeep.suri@dtu.ac.in',
    bio: 'Prof. Pradeep Kumar Suri is a distinguished expert in e-governance and IT management. His pioneering work in implementing ICT solutions in agriculture and public sector has significantly contributed to digital transformation initiatives.',
  },
  {
    id: 7,
    name: 'Dr. Mohit Beniwal',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '📊',
    expertise: ['Business Analytics', 'Information Technology', 'Finance Analytics', 'Time Series Analysis', 'Artificial Intelligence'],
    email: 'mohit.beniwal@dtu.ac.in',
    bio: 'Dr. Mohit Beniwal combines business analytics with artificial intelligence to solve complex financial problems. His expertise in time series analysis and finance analytics helps organizations make data-driven decisions.',
  },
  {
    id: 8,
    name: 'Mr. Yashdeep Singh',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '🎯',
    expertise: ['Marketing Management', 'Information Technology Management'],
    email: 'yashdeep.singh@dtu.ac.in',
    bio: 'Mr. Yashdeep Singh specializes in the intersection of marketing and information technology. His work focuses on how modern IT systems can enhance marketing strategies and drive business growth in the digital age.',
  },
  {
    id: 9,
    name: 'Prof. Rajan Yadav',
    designation: 'Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '📢',
    expertise: ['Behavioral Dimensions of Technological Adoption', 'Omnichannel', 'Ecological Impact of Marketing'],
    email: 'rajan.yadav@dtu.ac.in',
    bio: 'Prof. Rajan Yadav explores the behavioral aspects of technology adoption and sustainable marketing practices. His research on omnichannel strategies and the ecological impact of marketing helps businesses balance growth with environmental responsibility.',
  },
  {
    id: 10,
    name: 'Dr. Yogesh Sharma',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '🌱',
    expertise: ['Marketing', 'Subscription', 'Servitization', 'Green Marketing', 'Sustainability', 'AI', 'Data Analytics', 'Neural Networks', 'BRICS'],
    email: 'yogesh.sharma@dtu.ac.in',
    bio: 'Dr. Yogesh Sharma is at the forefront of sustainable business practices, combining green marketing with AI and data analytics. His research on subscription models and servitization, particularly in BRICS economies, offers valuable insights for modern businesses.',
  },
  {
    id: 11,
    name: 'Dr. Archana Singh',
    designation: 'Associate Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '📈',
    expertise: ['Financial Management', 'Financial Accounting', 'Investment Management', 'Derivatives and Risk Management', 'Corporate Valuation and Corporate Governance'],
    email: 'archana.singh@dtu.ac.in',
    bio: 'Dr. Archana Singh is an accomplished expert in financial management and corporate governance. Her extensive knowledge in derivatives, risk management, and corporate valuation equips students with essential skills for the finance industry.',
  },
  {
    id: 12,
    name: 'Dr. Chandan Sharma',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '💰',
    expertise: ['Finance', 'Strategy'],
    email: 'chandan.sharma@dtu.ac.in',
    bio: 'Dr. Chandan Sharma brings a strategic perspective to finance education. His expertise in financial strategy helps students understand how financial decisions align with broader organizational goals and competitive positioning.',
  },
  {
    id: 13,
    name: 'Dr. Deep Shree',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '🏛️',
    expertise: ['Public Sector Marketing', 'Not for Profit Marketing', 'Brand Management', 'Qualitative Research in Management'],
    email: 'deep.shree@dtu.ac.in',
    bio: 'Dr. Deep Shree specializes in public sector and non-profit marketing, bringing unique insights into brand management for social organizations. Her qualitative research approach provides deep understanding of marketing in non-commercial contexts.',
  },
  {
    id: 14,
    name: 'Dr. Seema',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '👔',
    expertise: ['Non-Standard Employments', 'Agile Workforce', 'Platform/Gig Working', 'Knowledge Management', 'Leadership', 'Algorithmic Management', 'Portfolio Careers'],
    email: 'seema@dtu.ac.in',
    bio: 'Dr. Seema is a leading researcher in modern workforce dynamics, exploring the evolving landscape of gig economy, agile workforces, and algorithmic management. Her work helps organizations navigate the future of work and portfolio careers.',
  },
  {
    id: 15,
    name: 'Dr. Shelly Gupta',
    designation: 'Assistant Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '📱',
    expertise: ['Information System Adoption', 'Financial Inclusion', 'Consumer Behaviour', 'Mobile Financial Services'],
    email: 'shelly.gupta@dtu.ac.in',
    bio: 'Dr. Shelly Gupta focuses on digital financial inclusion and consumer behavior in the mobile era. Her research on information system adoption and mobile financial services contributes to making financial services more accessible.',
  },
  {
    id: 16,
    name: 'Dr. Shikha N Khera',
    designation: 'Associate Professor, Delhi School of Management',
    department: 'Delhi School of Management',
    emoji: '👥',
    expertise: ['Human Resource Management', 'Organisational Behaviour', 'Strategic Management'],
    email: 'shikha.khera@dtu.ac.in',
    bio: 'Dr. Shikha N Khera is an expert in human resource management and organizational behavior. Her strategic approach to HR helps students understand how people management aligns with organizational strategy and success.',
  },
  {
    id: 17,
    name: 'Dr. Kusum Lata',
    designation: 'Assistant Professor, East Delhi Campus',
    department: 'East Delhi Campus',
    emoji: '🔬',
    expertise: ['Machine Learning', 'Data Mining', 'Software Quality and Metrics', 'Data Analytics', 'Information Systems'],
    email: 'kusum.lata@dtu.ac.in',
    bio: 'Dr. Kusum Lata specializes in machine learning and data mining with a focus on software quality metrics. Her research in data analytics and information systems bridges the gap between theoretical computer science and practical applications.',
  },
];

const departments = [
  'All',
  'Applied Mathematics',
  'Computer Science & Engineering',
  'Software Engineering',
  'Delhi School of Management',
  'East Delhi Campus',
];

export function Faculty() {
  const [selectedDepartment, setSelectedDepartment] = React.useState('All');
  const [expandedId, setExpandedId] = React.useState<number | null>(null);

  const filteredFaculty =
    selectedDepartment === 'All'
      ? facultyMembers
      : facultyMembers.filter((faculty) => faculty.department === selectedDepartment);

  const toggleExpanded = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#fafaf9] via-white to-[#f8f6f3] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
          <p className="micro-label text-[#800000] mb-4">MEET OUR TEAM</p>
          <h1 className="text-5xl md:text-6xl text-gray-900 mb-6">Our Faculty</h1>
          <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
            Meet the expert educators and industry professionals who bring real-world experience
            to the classroom. Our faculty members are dedicated to bridging the gap between
            academics and practical industry skills at DTU EDGE.
          </p>
        </div>
      </div>

      {/* Department Filter */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-wrap gap-3 mb-16">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDepartment(dept)}
              className={`px-6 py-3 rounded-lg transition-all duration-300 ${
                selectedDepartment === dept
                  ? 'bg-[#800000] text-white shadow-md'
                  : 'card-secondary text-gray-700 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
          {filteredFaculty.map((faculty) => (
            <div
              key={faculty.id}
              className="card-primary rounded-xl overflow-hidden card-hover"
            >
              {/* Faculty Image/Emoji */}
              <div className="relative h-56 bg-gradient-to-br from-[#f8f6f3] to-white flex items-center justify-center border-b border-gray-100">
                <img
                  src={facultyAvatar}
                  alt={`${faculty.name} profile`}
                  className="h-28 w-28 object-contain"
                  loading="lazy"
                />
              </div>

              {/* Faculty Info */}
              <div className="p-8">
                <h3 className="text-2xl text-gray-900 mb-2">{faculty.name}</h3>
                <p className="text-sm text-[#800000] mb-6">{faculty.designation}</p>

                {/* Expertise Tags */}
                <div className="mb-6">
                  <p className="micro-label text-gray-500 mb-3">Areas of Interest</p>
                  <div className="flex flex-wrap gap-2">
                    {faculty.expertise.slice(0, 4).map((area, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 text-xs rounded-md bg-[#800000]/5 text-[#800000] border border-[#800000]/10"
                      >
                        {area}
                      </span>
                    ))}
                    {faculty.expertise.length > 4 && (
                      <span className="px-3 py-1.5 text-xs rounded-md bg-gray-50 text-gray-600 border border-gray-200">
                        +{faculty.expertise.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Expandable Bio Section */}
                {expandedId === faculty.id && (
                  <div className="mb-6 p-6 bg-[#f8f6f3] rounded-lg border border-gray-100">
                    <p className="text-sm text-gray-700 leading-relaxed">{faculty.bio}</p>
                  </div>
                )}

                {/* Contact & Expand Button */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <a
                    href={`mailto:${faculty.email}`}
                    className="flex items-center justify-center w-12 h-12 bg-[#800000]/5 rounded-lg hover:bg-[#800000]/10 transition-colors group"
                    title="Email"
                  >
                    <Mail className="h-5 w-5 text-[#800000]" />
                  </a>
                  
                  <button
                    onClick={() => toggleExpanded(faculty.id)}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm text-[#800000] hover:bg-[#800000]/5 rounded-lg transition-all duration-300"
                  >
                    {expandedId === faculty.id ? (
                      <>
                        Show Less <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Read More <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFaculty.length === 0 && (
          <div className="text-center py-20">
            <div className="card-primary rounded-2xl p-12 max-w-md mx-auto">
              <p className="text-xl text-gray-600 mb-2">No faculty members found</p>
              <p className="text-gray-500">Try selecting a different department</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
