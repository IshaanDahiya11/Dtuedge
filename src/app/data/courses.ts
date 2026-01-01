// DTU EDGE Course data
export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  instructor?: string;
  topics: string[];
  enrolled?: boolean;
  progress?: number;
  // Extended properties for detail page
  university?: string;
  updatedOn?: string;
  officialWebsite?: string;
  tags?: string[];
  longDescription?: string;
  instructions?: string[];
  importantDates?: { label: string; date: string }[];
  price?: number;
  batchSize?: string;
  registrationDeadline?: string;
  facultyDetails?: {
    name: string;
    designation: string;
    expertise: string[];
  };
  campusAvailability?: {
    available: boolean;
    locations?: string[];
  };
  prerequisites?: string[];
  learningOutcomes?: string[];
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Python Programming',
    category: 'Programming',
    description: 'To introduce fundamentals of programming using Python and understand the concepts of program.',
    duration: '42 hours',
    level: 'Beginner',
    topics: ['Python Basics', 'Control Structures', 'Functions and Modules', 'File Handling', 'Data Science Libraries'],
    university: 'Delhi Technological University',
    updatedOn: 'Dec 30, 2025',
    officialWebsite: 'https://dtu.ac.in',
    tags: ['Programming', 'Beginner'],
    longDescription: 'This course introduces students to the fundamentals of programming using Python. You will learn basic programming constructs, control structures, functions, and modules, progressing to file handling and data analysis using Python libraries. The course emphasizes hands-on practice and real-world applications.',
    instructions: [
      'Attend all lecture sessions',
      'Complete weekly coding assignments',
      'Practice on provided coding exercises',
      'Submit assignments on time',
      'Participate in lab sessions',
    ],
    importantDates: [
      { label: 'Registration Deadline', date: 'Jan 15, 2026' },
      { label: 'Course Start Date', date: 'Jan 20, 2026' },
      { label: 'Final Assessment', date: 'Mar 10, 2026' },
    ],
    batchSize: '50-60 Students',
    registrationDeadline: '15th January 2026',
    campusAvailability: {
      available: true,
      locations: ['DTU Main Campus', 'Online Sessions'],
    },
    prerequisites: ['Basic Computer Knowledge'],
    learningOutcomes: [
      'Understand the fundamentals of Python programming and its basic constructs',
      'Apply control structures, functions, and modules for problem-solving',
      'Implement object-oriented programming concepts in Python',
      'Work with file handling, libraries, and exceptions for real-world applications',
      'Analyze and visualize data using Python libraries for data science and analytics',
    ],
  },
  {
    id: '2',
    title: 'MATLAB Programming',
    category: 'Programming',
    description: 'To introduce fundamentals of programming using MATLAB and understand the concepts of program.',
    duration: '42 hours',
    level: 'Beginner',
    topics: ['MATLAB Basics', 'Control Structures', 'Functions', 'File Operations', 'Data Visualization'],
    university: 'Delhi Technological University',
    updatedOn: 'Dec 30, 2025',
    officialWebsite: 'https://dtu.ac.in',
    tags: ['Programming', 'Beginner'],
    longDescription: 'This course introduces students to programming fundamentals using MATLAB. Learn to solve computational problems, perform data analysis, and create visualizations. The course covers basic programming concepts through advanced file handling and data analysis techniques using MATLAB\'s powerful computational environment.',
    instructions: [
      'Attend all lecture sessions',
      'Complete weekly coding assignments',
      'Practice on provided MATLAB exercises',
      'Submit assignments on time',
      'Participate in lab sessions',
    ],
    importantDates: [
      { label: 'Registration Deadline', date: 'Jan 15, 2026' },
      { label: 'Course Start Date', date: 'Jan 20, 2026' },
      { label: 'Final Assessment', date: 'Mar 10, 2026' },
    ],
    batchSize: '50-60 Students',
    registrationDeadline: '15th January 2026',
    campusAvailability: {
      available: true,
      locations: ['DTU Main Campus', 'Online Sessions'],
    },
    prerequisites: ['Basic Computer Knowledge'],
    learningOutcomes: [
      'Understand the fundamentals of MATLAB programming and its computational environment',
      'Apply control structures, functions, and file operations for problem-solving',
      'Implement matrix operations and numerical methods using MATLAB',
      'Work with MATLAB toolboxes and packages for scientific computing',
      'Analyze and visualize data using MATLAB plotting and visualization functions',
    ],
  },
  {
    id: '3',
    title: 'R Programming',
    category: 'Programming',
    description: 'To introduce fundamentals of programming using R Programming and understand the concepts of program.',
    duration: '42 hours',
    level: 'Beginner',
    topics: ['R Basics', 'Data Frames', 'Statistical Analysis', 'Data Visualization', 'R Packages'],
    university: 'Delhi Technological University',
    updatedOn: 'Dec 30, 2025',
    officialWebsite: 'https://dtu.ac.in',
    tags: ['Programming', 'Beginner'],
    longDescription: 'This course introduces fundamental programming concepts using R. Learn to work with data structures, perform statistical analysis, and create compelling visualizations. The course emphasizes practical data analysis techniques and prepares students for advanced data science work.',
    instructions: [
      'Attend all lecture sessions',
      'Complete weekly coding assignments',
      'Practice on provided R exercises',
      'Submit assignments on time',
      'Participate in lab sessions',
    ],
    importantDates: [
      { label: 'Registration Deadline', date: 'Jan 15, 2026' },
      { label: 'Course Start Date', date: 'Jan 20, 2026' },
      { label: 'Final Assessment', date: 'Mar 10, 2026' },
    ],
    batchSize: '50-60 Students',
    registrationDeadline: '15th January 2026',
    campusAvailability: {
      available: true,
      locations: ['DTU Main Campus', 'Online Sessions'],
    },
    prerequisites: ['Basic Computer Knowledge'],
    learningOutcomes: [
      'Describe the basic concepts, features, and data structures of R programming',
      'Apply R programming constructs such as variables, control structures, and functions to solve basic computational problems',
      'Analyze and manipulate structured data using R data frames, packages like DPLYR, and data visualization libraries',
      'Evaluate statistical properties and perform hypothesis testing using R\'s built-in functions and packages',
      'Design and develop an end-to-end data analysis project using R, incorporating data cleaning, and visualization',
    ],
  },
  {
    id: '4',
    title: 'C Programming',
    category: 'Programming',
    description: 'To introduce fundamentals of programming using C Programming and understand the concepts of program.',
    duration: '42 hours',
    level: 'Beginner',
    topics: ['C Basics', 'Operators', 'Control Structures', 'Arrays and Pointers', 'Data Files', 'Searching and Sorting'],
    university: 'Delhi Technological University',
    updatedOn: 'Dec 30, 2025',
    officialWebsite: 'https://dtu.ac.in',
    tags: ['Programming', 'Beginner'],
    longDescription: 'This course introduces fundamental programming concepts using C. Master the basics of console I/O, operators, decision structures, loops, functions, arrays, pointers, and file handling. Learn to develop efficient programs and implement searching and sorting algorithms.',
    instructions: [
      'Attend all lecture sessions',
      'Complete weekly coding assignments',
      'Practice on provided C programming exercises',
      'Submit assignments on time',
      'Participate in lab sessions',
    ],
    importantDates: [
      { label: 'Registration Deadline', date: 'Jan 15, 2026' },
      { label: 'Course Start Date', date: 'Jan 20, 2026' },
      { label: 'Final Assessment', date: 'Mar 10, 2026' },
    ],
    batchSize: '50-60 Students',
    registrationDeadline: '15th January 2026',
    campusAvailability: {
      available: true,
      locations: ['DTU Main Campus', 'Online Sessions'],
    },
    prerequisites: ['Basic Computer Knowledge'],
    learningOutcomes: [
      'Ability to utilize console input output statements in C',
      'Ability to understand and analyse the various C operators',
      'Ability to use decision structures, loops, and functions in C',
      'Ability to process data in arrays, pointers, structures and data files',
      'Ability to understand and write searching and sorting programs in C',
      'Ability to develop effective and efficient programs in C',
    ],
  },
  {
    id: '5',
    title: 'Java Programming',
    category: 'Programming',
    description: 'To introduce fundamentals of programming using JAVA Programming and understand the concepts of program.',
    duration: '42 hours',
    level: 'Beginner',
    topics: ['OOP Concepts', 'Classes and Objects', 'Inheritance', 'Polymorphism', 'Exception Handling', 'GUI Programming', 'Network Programming'],
    university: 'Delhi Technological University',
    updatedOn: 'Dec 30, 2025',
    officialWebsite: 'https://dtu.ac.in',
    tags: ['Programming', 'Beginner'],
    longDescription: 'This course introduces object-oriented programming using Java. Learn to define classes, objects, and relationships, apply OOP concepts like inheritance and polymorphism, handle exceptions, and develop GUI applications. Build real-world programming solutions using Java.',
    instructions: [
      'Attend all lecture sessions',
      'Complete weekly coding assignments',
      'Practice on provided Java exercises',
      'Submit assignments on time',
      'Participate in lab sessions',
    ],
    importantDates: [
      { label: 'Registration Deadline', date: 'Jan 15, 2026' },
      { label: 'Course Start Date', date: 'Jan 20, 2026' },
      { label: 'Final Assessment', date: 'Mar 10, 2026' },
    ],
    batchSize: '50-60 Students',
    registrationDeadline: '15th January 2026',
    campusAvailability: {
      available: true,
      locations: ['DTU Main Campus', 'Online Sessions'],
    },
    prerequisites: ['Basic Computer Knowledge'],
    learningOutcomes: [
      'Define the object-oriented features of Java',
      'Identify classes, objects, members of a class and relationships among them needed for a specific problem',
      'Explain how to apply the major object-oriented concepts such as encapsulation, inheritance, polymorphism, exception handling, etc to implement object-oriented programs in Java',
      'Develop, compile and test programming solutions of real life problems in Java',
      'Design and develop Java application programs using GUI, Swings, network programming etc',
    ],
  },
  {
    id: '6',
    title: 'Soft Skills and Placement Readiness',
    category: 'Professional Development',
    description: 'To make students fully placement-ready by strengthening their communication, confidence, emotional intelligence, teamwork, leadership, problem-solving, interview skills, presentation skills, resume building, aptitude, and overall professional behaviour.',
    duration: '25 hours',
    level: 'Beginner',
    topics: ['Communication Skills', 'Teamwork & Leadership', 'Resume Building', 'Interview Skills', 'Problem-Solving', 'Professional Etiquette', 'Presentation Skills'],
    university: 'Delhi Technological University',
    updatedOn: 'Dec 30, 2025',
    officialWebsite: 'https://dtu.ac.in',
    tags: ['Professional Development', 'Career Skills'],
    longDescription: 'This comprehensive course prepares students for successful career placements by developing essential soft skills. Master professional communication, teamwork, leadership, interview techniques, resume building, and workplace etiquette to enhance your employability and career growth.',
    instructions: [
      'Attend all sessions actively',
      'Complete communication and teamwork exercises',
      'Prepare professional resume and cover letters',
      'Participate in mock interviews',
      'Practice presentation skills',
    ],
    importantDates: [
      { label: 'Registration Deadline', date: 'Jan 15, 2026' },
      { label: 'Course Start Date', date: 'Jan 20, 2026' },
      { label: 'Final Assessment', date: 'Feb 20, 2026' },
    ],
    batchSize: '60-80 Students',
    registrationDeadline: '15th January 2026',
    campusAvailability: {
      available: true,
      locations: ['DTU Main Campus', 'Hybrid Mode'],
    },
    prerequisites: ['Basic Computer Knowledge'],
    learningOutcomes: [
      'Demonstrate effective verbal, non-verbal, and written communication skills in professional contexts',
      'Exhibit teamwork, leadership, and interpersonal abilities in collaborative environments',
      'Prepare professional resumes, cover letters, and digital profiles to enhance employability',
      'Perform confidently in group discussions and personal interviews with appropriate etiquette',
      'Apply problem-solving, logical reasoning, and decision-making skills in workplace situations',
      'Display professionalism, adaptability, and ethical behavior for career growth',
    ],
  },
];

export const categories = [
  'All',
  'Programming',
  'Professional Development',
];