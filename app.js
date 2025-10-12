// Enhanced Application Data with Course Catalog
const courseCatalog = {
  technology: [
    {
      id: 1,
      title: "Full Stack Web Development Bootcamp",
      instructor: "Rohit Sharma",
      duration: "16 weeks",
      level: "Intermediate",
      nsqf_level: 4,
      rating: 4.8,
      students: 2847,
      price: "₹24,999",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      description: "Comprehensive bootcamp covering frontend and backend development with hands-on projects and industry mentorship.",
      preview_video: "Available",
      certificate: "Industry Recognized",
      job_assistance: true,
      prerequisites: ["Basic Computer Skills", "Problem Solving Aptitude"],
      syllabus: ["HTML & CSS Fundamentals", "JavaScript ES6+", "React Development", "Node.js & Express", "Database Design", "Deployment & DevOps"]
    },
    {
      id: 2,
      title: "Python for Data Science",
      instructor: "Dr. Anita Gupta",
      duration: "12 weeks",
      level: "Beginner",
      nsqf_level: 3,
      rating: 4.9,
      students: 3152,
      price: "₹18,999",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Machine Learning"],
      description: "Master Python programming for data analysis and visualization with real-world datasets and projects.",
      preview_video: "Available",
      certificate: "Python Institute Certified",
      job_assistance: true,
      prerequisites: ["Basic Mathematics", "Logical Thinking"],
      syllabus: ["Python Basics", "Data Structures", "Pandas & NumPy", "Data Visualization", "Statistical Analysis", "ML Fundamentals"]
    },
    {
      id: 3,
      title: "Cybersecurity Fundamentals",
      instructor: "Captain Vikram Singh",
      duration: "10 weeks",
      level: "Intermediate",
      nsqf_level: 5,
      rating: 4.7,
      students: 1874,
      price: "₹22,999",
      skills: ["Network Security", "Ethical Hacking", "Risk Assessment", "Incident Response"],
      description: "Essential cybersecurity concepts and practical applications for modern digital infrastructure.",
      preview_video: "Available",
      certificate: "CompTIA Security+ Prep",
      job_assistance: true,
      prerequisites: ["Basic Networking", "Computer Fundamentals"],
      syllabus: ["Security Fundamentals", "Network Security", "Ethical Hacking", "Risk Management", "Incident Response", "Compliance"]
    },
    {
      id: 4,
      title: "Mobile App Development with React Native",
      instructor: "Priya Patel",
      duration: "14 weeks",
      level: "Advanced",
      nsqf_level: 5,
      rating: 4.6,
      students: 967,
      price: "₹26,999",
      skills: ["React Native", "JavaScript", "Mobile UI/UX", "API Integration"],
      description: "Build cross-platform mobile applications with React Native and deploy to app stores.",
      preview_video: "Available",
      certificate: "Meta React Native Certified",
      job_assistance: true,
      prerequisites: ["JavaScript Proficiency", "React Basics"],
      syllabus: ["React Native Basics", "Navigation", "State Management", "Native Modules", "Testing", "Deployment"]
    },
    {
      id: 5,
      title: "AI and Machine Learning Fundamentals",
      instructor: "Prof. Rajesh Kumar",
      duration: "20 weeks",
      level: "Advanced",
      nsqf_level: 6,
      rating: 4.9,
      students: 1543,
      price: "₹34,999",
      skills: ["Machine Learning", "Deep Learning", "TensorFlow", "AI Ethics"],
      description: "Comprehensive introduction to AI and ML concepts with practical implementation.",
      preview_video: "Available",
      certificate: "Google AI Certificate",
      job_assistance: true,
      prerequisites: ["Python Programming", "Statistics", "Linear Algebra"],
      syllabus: ["ML Fundamentals", "Supervised Learning", "Unsupervised Learning", "Deep Learning", "Neural Networks", "AI Ethics"]
    }
  ],
  healthcare: [
    {
      id: 6,
      title: "Certified Nursing Assistant (CNA) Program",
      instructor: "Sister Mary Thomas",
      duration: "8 weeks",
      level: "Beginner",
      nsqf_level: 3,
      rating: 4.8,
      students: 2341,
      price: "₹15,999",
      skills: ["Patient Care", "Medical Terminology", "Vital Signs", "Infection Control"],
      description: "Comprehensive training for nursing assistants with clinical practice and certification.",
      preview_video: "Available",
      certificate: "State Board Certified",
      job_assistance: true,
      prerequisites: ["High School Diploma", "Physical Fitness"],
      syllabus: ["Nursing Fundamentals", "Patient Care", "Medical Terminology", "Vital Signs", "Infection Control", "Clinical Practice"]
    },
    {
      id: 7,
      title: "Medical Coding and Billing",
      instructor: "Dr. Sunita Sharma",
      duration: "12 weeks",
      level: "Intermediate",
      nsqf_level: 4,
      rating: 4.7,
      students: 1876,
      price: "₹19,999",
      skills: ["ICD-10", "CPT Coding", "Medical Billing", "Healthcare Software"],
      description: "Master medical coding systems and billing procedures for healthcare administration.",
      preview_video: "Available",
      certificate: "AHIMA Approved",
      job_assistance: true,
      prerequisites: ["Medical Terminology", "Basic Computer Skills"],
      syllabus: ["Medical Terminology", "ICD-10 Coding", "CPT Coding", "Billing Procedures", "Healthcare Software", "Compliance"]
    },
    {
      id: 8,
      title: "Pharmacy Technician Training",
      instructor: "Pharmacist Raj Malhotra",
      duration: "10 weeks",
      level: "Intermediate",
      nsqf_level: 4,
      rating: 4.6,
      students: 1234,
      price: "₹17,999",
      skills: ["Pharmaceutical Calculations", "Drug Interactions", "Prescription Processing"],
      description: "Professional training for pharmacy technicians with hands-on experience.",
      preview_video: "Available",
      certificate: "Pharmacy Council Certified",
      job_assistance: true,
      prerequisites: ["Basic Mathematics", "Chemistry Knowledge"],
      syllabus: ["Pharmacy Operations", "Pharmaceutical Calculations", "Drug Classifications", "Prescription Processing", "Safety Protocols", "Regulations"]
    },
    {
      id: 9,
      title: "Digital Health and Telemedicine",
      instructor: "Dr. Kavita Reddy",
      duration: "6 weeks",
      level: "Advanced",
      nsqf_level: 5,
      rating: 4.9,
      students: 892,
      price: "₹21,999",
      skills: ["Health Informatics", "Telemedicine", "Digital Health Tools", "Data Privacy"],
      description: "Modern healthcare technology and digital transformation in medical practice.",
      preview_video: "Available",
      certificate: "Healthcare IT Certified",
      job_assistance: true,
      prerequisites: ["Healthcare Background", "Technology Aptitude"],
      syllabus: ["Health Informatics", "Telemedicine Platforms", "Digital Health Tools", "Data Privacy", "EHR Systems", "Healthcare Analytics"]
    }
  ],
  manufacturing: [
    {
      id: 10,
      title: "Lean Manufacturing and Six Sigma",
      instructor: "Engineer Suresh Kumar",
      duration: "8 weeks",
      level: "Intermediate",
      nsqf_level: 4,
      rating: 4.7,
      students: 1567,
      price: "₹16,999",
      skills: ["Lean Principles", "Six Sigma", "Process Improvement", "Waste Reduction"],
      description: "Master efficiency and quality improvement methodologies for manufacturing excellence.",
      preview_video: "Available",
      certificate: "Six Sigma Yellow Belt",
      job_assistance: true,
      prerequisites: ["Manufacturing Experience", "Statistical Basics"],
      syllabus: ["Lean Fundamentals", "Six Sigma Tools", "Process Mapping", "Statistical Analysis", "Project Management", "Implementation"]
    },
    {
      id: 11,
      title: "Industrial Automation and Robotics",
      instructor: "Prof. Arjun Singh",
      duration: "16 weeks",
      level: "Advanced",
      nsqf_level: 6,
      rating: 4.8,
      students: 743,
      price: "₹29,999",
      skills: ["PLC Programming", "Robotics", "Automation Systems", "Industry 4.0"],
      description: "Advanced manufacturing automation technologies and Industry 4.0 concepts.",
      preview_video: "Available",
      certificate: "Automation Engineer Certified",
      job_assistance: true,
      prerequisites: ["Electrical Engineering", "Programming Knowledge"],
      syllabus: ["PLC Programming", "Industrial Robotics", "SCADA Systems", "IoT in Manufacturing", "Predictive Maintenance", "Smart Factory"]
    },
    {
      id: 12,
      title: "Quality Control and Assurance",
      instructor: "Manager Deepa Agarwal",
      duration: "6 weeks",
      level: "Beginner",
      nsqf_level: 3,
      rating: 4.6,
      students: 1432,
      price: "₹12,999",
      skills: ["Quality Systems", "Testing Procedures", "Documentation", "Standards Compliance"],
      description: "Essential quality control methods and procedures for manufacturing industries.",
      preview_video: "Available",
      certificate: "Quality Inspector Certified",
      job_assistance: true,
      prerequisites: ["Attention to Detail", "Basic Mathematics"],
      syllabus: ["Quality Fundamentals", "Statistical Process Control", "Testing Methods", "Documentation", "ISO Standards", "Audit Procedures"]
    }
  ],
  soft_skills: [
    {
      id: 13,
      title: "Communication Mastery for Professionals",
      instructor: "Trainer Meera Singh",
      duration: "4 weeks",
      level: "Beginner",
      nsqf_level: 2,
      rating: 4.9,
      students: 3456,
      price: "₹8,999",
      skills: ["Public Speaking", "Business Communication", "Presentation Skills", "Active Listening"],
      description: "Enhance your communication skills for career success and professional growth.",
      preview_video: "Available",
      certificate: "Communication Excellence",
      job_assistance: false,
      prerequisites: ["None"],
      syllabus: ["Communication Fundamentals", "Public Speaking", "Business Writing", "Presentation Skills", "Active Listening", "Conflict Resolution"]
    },
    {
      id: 14,
      title: "Leadership and Team Management",
      instructor: "Coach Ashok Kumar",
      duration: "6 weeks",
      level: "Intermediate",
      nsqf_level: 4,
      rating: 4.8,
      students: 2187,
      price: "₹14,999",
      skills: ["Leadership Styles", "Team Building", "Conflict Resolution", "Decision Making"],
      description: "Develop leadership skills for management roles and team effectiveness.",
      preview_video: "Available",
      certificate: "Leadership Excellence",
      job_assistance: false,
      prerequisites: ["Work Experience", "Communication Skills"],
      syllabus: ["Leadership Fundamentals", "Team Building", "Motivation Techniques", "Conflict Management", "Performance Management", "Strategic Thinking"]
    },
    {
      id: 15,
      title: "Project Management Professional (PMP) Prep",
      instructor: "PM Expert Sanjay Gupta",
      duration: "12 weeks",
      level: "Advanced",
      nsqf_level: 6,
      rating: 4.9,
      students: 1876,
      price: "₹24,999",
      skills: ["Project Planning", "Risk Management", "Agile Methodologies", "Stakeholder Management"],
      description: "Comprehensive PMP certification preparation with real-world project scenarios.",
      preview_video: "Available",
      certificate: "PMP Exam Ready",
      job_assistance: true,
      prerequisites: ["Project Experience", "Bachelor's Degree"],
      syllabus: ["Project Fundamentals", "Project Planning", "Risk Management", "Quality Management", "Stakeholder Management", "Agile Practices"]
    }
  ]
};

const achievementsBadges = [
  {
    id: 1,
    name: "Quick Learner",
    description: "Complete first course within 2 weeks",
    icon: "⚡",
    points: 100,
    earned: false
  },
  {
    id: 2,
    name: "Skill Master",
    description: "Achieve expert level in any skill",
    icon: "🎯",
    points: 500,
    earned: false
  },
  {
    id: 3,
    name: "Course Collector",
    description: "Complete 5 courses",
    icon: "📚",
    points: 300,
    earned: false
  },
  {
    id: 4,
    name: "NSQF Climber",
    description: "Advance to next NSQF level",
    icon: "🏔️",
    points: 750,
    earned: false
  },
  {
    id: 5,
    name: "Mentor's Choice",
    description: "Get recommended by a mentor",
    icon: "⭐",
    points: 250,
    earned: false
  },
  {
    id: 6,
    name: "Perfect Score",
    description: "Score 100% in any assessment",
    icon: "💯",
    points: 200,
    earned: false
  },
  {
    id: 7,
    name: "Consistent Learner",
    description: "Study for 30 consecutive days",
    icon: "🔥",
    points: 400,
    earned: false
  },
  {
    id: 8,
    name: "First Steps",
    description: "Complete your first course",
    icon: "🎓",
    points: 50,
    earned: true
  }
];

const learningPaths = {
  web_developer: {
    title: "Full Stack Web Developer",
    duration: "6-8 months",
    courses: [1, 2, 13, 15],
    skills_outcome: ["Frontend Development", "Backend Development", "Database Management", "Project Management"],
    career_options: ["Web Developer", "Full Stack Developer", "Technical Lead"],
    salary_range: "₹4-12 LPA"
  },
  data_scientist: {
    title: "Data Science Professional",
    duration: "8-10 months",
    courses: [2, 5, 14, 15],
    skills_outcome: ["Data Analysis", "Machine Learning", "Statistical Modeling", "Leadership"],
    career_options: ["Data Scientist", "ML Engineer", "Data Analyst"],
    salary_range: "₹6-20 LPA"
  },
  healthcare_professional: {
    title: "Healthcare Specialist",
    duration: "4-6 months",
    courses: [6, 7, 9, 13],
    skills_outcome: ["Patient Care", "Medical Systems", "Digital Health", "Communication"],
    career_options: ["Nursing Assistant", "Medical Coder", "Healthcare Administrator"],
    salary_range: "₹3-8 LPA"
  },
  manufacturing_expert: {
    title: "Manufacturing Excellence Specialist",
    duration: "5-7 months",
    courses: [10, 11, 12, 14],
    skills_outcome: ["Lean Manufacturing", "Automation", "Quality Control", "Leadership"],
    career_options: ["Quality Engineer", "Process Improvement Specialist", "Production Manager"],
    salary_range: "₹5-15 LPA"
  }
};

const courseReviews = [
  {
    course_id: 1,
    student: "Amit Patel",
    rating: 5,
    review: "Excellent course! The instructor explained everything clearly and the projects were very practical. Got a job as full stack developer within 3 months!",
    date: "2025-09-15"
  },
  {
    course_id: 2,
    student: "Priya Sharma",
    rating: 5,
    review: "Perfect introduction to data science. Got a job as data analyst after completing this course! The hands-on projects were amazing.",
    date: "2025-09-20"
  },
  {
    course_id: 6,
    student: "Rahul Singh",
    rating: 4,
    review: "Great practical training. The clinical skills practice was very helpful. Now working at Apollo Hospital.",
    date: "2025-09-25"
  },
  {
    course_id: 5,
    student: "Sneha Gupta",
    rating: 5,
    review: "Comprehensive AI/ML course. The professor is excellent and the projects are industry-relevant. Highly recommended!",
    date: "2025-09-28"
  },
  {
    course_id: 13,
    student: "Vikram Mehta",
    rating: 5,
    review: "Transformed my communication skills completely. More confident in presentations and meetings now.",
    date: "2025-10-01"
  }
];

// Application Data
const psychometricQuestions = [
  {
    id: 1,
    question: "You prefer working with...",
    type: "multiple_choice",
    options: ["People", "Data", "Machines", "Ideas"],
    category: "work_style"
  },
  {
    id: 2,
    question: "When solving a problem, you usually...",
    type: "multiple_choice",
    options: ["Think logically", "Try different ideas", "Ask for help", "Follow experience"],
    category: "problem_solving"
  },
  {
    id: 3,
    question: "Rate your comfort level with digital tools",
    type: "rating",
    scale: 5,
    category: "digital_literacy"
  },
  {
    id: 4,
    question: "How do you handle deadlines?",
    type: "multiple_choice",
    options: ["Early completion", "Just in time", "Often late", "Need reminders"],
    category: "time_management"
  },
  {
    id: 5,
    question: "In a team project, you typically...",
    type: "multiple_choice",
    options: ["Lead the team", "Contribute ideas", "Follow instructions", "Handle details"],
    category: "teamwork"
  },
  {
    id: 6,
    question: "Learning new skills makes you feel...",
    type: "multiple_choice",
    options: ["Excited", "Nervous", "Confident", "Overwhelmed"],
    category: "learning_attitude"
  },
  {
    id: 7,
    question: "You communicate best through...",
    type: "multiple_choice",
    options: ["Speaking", "Writing", "Visual aids", "Demonstrations"],
    category: "communication"
  },
  {
    id: 8,
    question: "When facing challenges, you...",
    type: "multiple_choice",
    options: ["Persist until solved", "Seek help quickly", "Try alternative approaches", "Take breaks and return"],
    category: "resilience"
  },
  {
    id: 9,
    question: "Your ideal work environment is...",
    type: "multiple_choice",
    options: ["Office setting", "Remote/flexible", "Field work", "Workshop/lab"],
    category: "work_environment"
  },
  {
    id: 10,
    question: "Rate your interest in continuous learning",
    type: "rating",
    scale: 5,
    category: "growth_mindset"
  }
];

const domainTests = {
  technology: [
    {
      question: "What does HTML stand for?",
      options: ["Hypertext Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hypertext Multi Language"],
      correct: 0
    },
    {
      question: "Which programming language is primarily used for web development?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correct: 1
    },
    {
      question: "What is the purpose of CSS?",
      options: ["Database management", "Styling web pages", "Server programming", "Network security"],
      correct: 1
    }
  ],
  healthcare: [
    {
      question: "Normal human body temperature is approximately...",
      options: ["98.6°F", "100°F", "96°F", "102°F"],
      correct: 0
    },
    {
      question: "CPR stands for...",
      options: ["Cardiac Pressure Relief", "Cardiopulmonary Resuscitation", "Critical Patient Response", "Cardiac Pulse Recovery"],
      correct: 1
    },
    {
      question: "What is the primary function of white blood cells?",
      options: ["Carry oxygen", "Fight infections", "Clot blood", "Transport nutrients"],
      correct: 1
    }
  ],
  manufacturing: [
    {
      question: "Quality control in manufacturing focuses on...",
      options: ["Cost reduction", "Speed of production", "Meeting specifications", "Worker safety only"],
      correct: 2
    },
    {
      question: "Lean manufacturing aims to...",
      options: ["Increase inventory", "Eliminate waste", "Hire more workers", "Use expensive materials"],
      correct: 1
    },
    {
      question: "What does 'Six Sigma' refer to?",
      options: ["Manufacturing speed", "Quality improvement methodology", "Safety protocols", "Cost reduction strategy"],
      correct: 1
    }
  ]
};

const nsqfLevels = [
  {
    level: 1,
    title: "Basic Skills",
    description: "Preparatory level with basic literacy and numeracy",
    duration: "6 months",
    sectors: ["General", "Foundation Skills"]
  },
  {
    level: 2,
    title: "Semi-skilled",
    description: "Basic occupational skills with limited responsibility",
    duration: "6-12 months",
    sectors: ["Agriculture", "Textiles", "Construction"]
  },
  {
    level: 3,
    title: "Skilled Worker",
    description: "Established routine work with some autonomy",
    duration: "1-2 years",
    sectors: ["Manufacturing", "Services", "IT-ITeS"]
  },
  {
    level: 4,
    title: "Advanced Skilled",
    description: "Higher level skills with supervisory responsibilities",
    duration: "1-2 years",
    sectors: ["Automotive", "Electronics", "Healthcare"]
  },
  {
    level: 5,
    title: "Technician Level",
    description: "Technical skills with analytical thinking",
    duration: "2-3 years",
    sectors: ["Engineering", "Medical Technology", "IT"]
  }
];

const jobOpportunities = [
  {
    title: "Junior Software Developer",
    company: "TechCorp India",
    location: "Bangalore",
    nsqf_level: 4,
    skills_required: ["Programming", "Problem Solving", "Communication"],
    type: "Full-time",
    experience: "0-2 years"
  },
  {
    title: "Healthcare Assistant",
    company: "Apollo Hospitals",
    location: "Delhi",
    nsqf_level: 3,
    skills_required: ["Patient Care", "Communication", "Basic Medical Knowledge"],
    type: "Full-time",
    experience: "0-1 years"
  },
  {
    title: "Manufacturing Technician",
    company: "Tata Motors",
    location: "Mumbai",
    nsqf_level: 5,
    skills_required: ["Technical Skills", "Quality Control", "Safety Protocols"],
    type: "Full-time",
    experience: "1-3 years"
  },
  {
    title: "Digital Marketing Specialist",
    company: "StartupHub Delhi",
    location: "New Delhi",
    nsqf_level: 4,
    skills_required: ["Digital Marketing", "Social Media", "Analytics"],
    type: "Full-time",
    experience: "1-2 years"
  }
];

const internshipOpportunities = [
  {
    title: "Web Development Intern",
    company: "Startup Hub",
    location: "Pune",
    duration: "3 months",
    skills_required: ["HTML", "CSS", "JavaScript"],
    stipend: "₹15,000/month"
  },
  {
    title: "Digital Marketing Intern",
    company: "Marketing Solutions",
    location: "Hyderabad",
    duration: "6 months",
    skills_required: ["Social Media", "Content Creation", "Analytics"],
    stipend: "₹12,000/month"
  },
  {
    title: "Healthcare Support Intern",
    company: "Community Health Center",
    location: "Chennai",
    duration: "4 months",
    skills_required: ["Patient Communication", "Basic Health Knowledge", "Documentation"],
    stipend: "₹10,000/month"
  }
];

const mentors = [
  {
    name: "Dr. Priya Sharma",
    expertise: ["Healthcare", "Medical Technology"],
    experience: "15 years",
    rating: 4.8,
    specialization: "Nursing and Patient Care",
    availability: "Weekends"
  },
  {
    name: "Rajesh Kumar",
    expertise: ["Software Development", "AI/ML"],
    experience: "12 years",
    rating: 4.9,
    specialization: "Full Stack Development",
    availability: "Evenings"
  },
  {
    name: "Anjali Singh",
    expertise: ["Manufacturing", "Quality Management"],
    experience: "18 years",
    rating: 4.7,
    specialization: "Automotive Industry",
    availability: "Flexible"
  },
  {
    name: "Vikram Patel",
    expertise: ["Digital Marketing", "E-commerce"],
    experience: "8 years",
    rating: 4.6,
    specialization: "Growth Strategy",
    availability: "Weekday evenings"
  }
];

const skillCategories = [
  {
    category: "Technical Skills",
    skills: ["Programming", "Data Analysis", "Digital Marketing", "Graphic Design", "Web Development"]
  },
  {
    category: "Soft Skills",
    skills: ["Communication", "Leadership", "Teamwork", "Problem Solving", "Time Management"]
  },
  {
    category: "Industry Specific",
    skills: ["Healthcare Protocols", "Manufacturing Processes", "Financial Analysis", "Educational Methods"]
  }
];

// Application State
let currentUser = null;
let currentUserType = 'learner';
let psychometricAnswers = [];
let domainAnswers = [];
let selectedDomain = null;
let currentPsychometricQuestion = 0;
let currentDomainQuestion = 0;
let userSkills = [];
let bookmarkedCourses = [];
let enrolledCourses = [];
let completedCourses = [];
let currentCourseFilter = {
  category: 'all',
  level: 'all',
  sort: 'rating'
};
let userAchievements = [];
let learningStreak = 0;
let hoursLearned = 0;
let skillPoints = 0;
let psychometricResults = null;
let domainResults = null;
let isHindi = false;

// Language translations (simplified)
const translations = {
  'SkillForge': {
    en: 'SkillForge',
    hi: 'कौशलकोश'
  },
  'Learner': {
    en: 'Learner',
    hi: 'शिक्षार्थी'
  },
  'Trainer': {
    en: 'Trainer',
    hi: 'प्रशिक्षक'
  },
  'Policymaker': {
    en: 'Policymaker',
    hi: 'नीति निर्माता'
  }
};

// Course Recommendation Functions
function getAllCourses() {
  const allCourses = [];
  Object.keys(courseCatalog).forEach(category => {
    courseCatalog[category].forEach(course => {
      allCourses.push({ ...course, category });
    });
  });
  return allCourses;
}

function getRecommendedCourses() {
  const allCourses = getAllCourses();
  const currentNSQF = Math.min(Math.floor(skillPoints / 100) + 1, 5);
  
  // Score courses based on user profile
  const scoredCourses = allCourses.map(course => {
    let score = 0;
    
    // Domain match bonus
    if (selectedDomain && course.category === selectedDomain) {
      score += 30;
    }
    
    // NSQF level appropriateness
    if (course.nsqf_level === currentNSQF || course.nsqf_level === currentNSQF + 1) {
      score += 25;
    } else if (Math.abs(course.nsqf_level - currentNSQF) <= 2) {
      score += 15;
    }
    
    // Skill gap analysis
    const userSkillNames = userSkills.map(s => s.name.toLowerCase());
    const courseSkillMatch = course.skills.filter(skill => 
      userSkillNames.some(userSkill => 
        userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
      )
    ).length;
    
    if (courseSkillMatch === 0) {
      score += 20; // New skills to learn
    } else {
      score += courseSkillMatch * 10; // Build on existing skills
    }
    
    // Rating and popularity
    score += course.rating * 5;
    score += Math.min(course.students / 100, 10);
    
    // Job assistance bonus
    if (course.job_assistance) {
      score += 15;
    }
    
    return { ...course, recommendationScore: score };
  });
  
  // Sort by recommendation score and return top recommendations
  return scoredCourses
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, 12);
}

function filterAndSortCourses(courses) {
  let filteredCourses = [...courses];
  
  // Apply category filter
  if (currentCourseFilter.category !== 'all') {
    filteredCourses = filteredCourses.filter(course => 
      course.category === currentCourseFilter.category
    );
  }
  
  // Apply level filter
  if (currentCourseFilter.level !== 'all') {
    filteredCourses = filteredCourses.filter(course => 
      course.level === currentCourseFilter.level
    );
  }
  
  // Apply sorting
  filteredCourses.sort((a, b) => {
    switch (currentCourseFilter.sort) {
      case 'rating':
        return b.rating - a.rating;
      case 'students':
        return b.students - a.students;
      case 'duration':
        return parseInt(a.duration) - parseInt(b.duration);
      case 'price':
        return parseInt(a.price.replace(/[₹,]/g, '')) - parseInt(b.price.replace(/[₹,]/g, ''));
      default:
        return b.rating - a.rating;
    }
  });
  
  return filteredCourses;
}

function renderCourseCard(course) {
  const isBookmarked = bookmarkedCourses.includes(course.id);
  const isEnrolled = enrolledCourses.includes(course.id);
  
  return `
    <div class="course-card" data-course-id="${course.id}">
      <div class="course-card-header">
        <h3 class="course-title">${course.title}</h3>
        <p class="course-instructor">by ${course.instructor}</p>
        <div class="course-meta">
          <div class="course-rating">
            <span>⭐ ${course.rating}</span>
          </div>
          <div class="course-students">
            <span>👥 ${course.students.toLocaleString()} students</span>
          </div>
        </div>
        <div class="course-badges">
          <span class="course-badge badge-level">${course.level}</span>
          <span class="course-badge badge-duration">${course.duration}</span>
          <span class="course-badge badge-nsqf">NSQF ${course.nsqf_level}</span>
        </div>
      </div>
      <div class="course-card-body">
        <p class="course-description">${course.description}</p>
        <div class="course-skills">
          <p class="course-skills-title">Skills You'll Learn</p>
          <div class="skills-tags">
            ${course.skills.slice(0, 4).map(skill => 
              `<span class="skill-tag">${skill}</span>`
            ).join('')}
            ${course.skills.length > 4 ? '<span class="skill-tag">+' + (course.skills.length - 4) + ' more</span>' : ''}
          </div>
        </div>
      </div>
      <div class="course-card-footer">
        <div class="course-price">${course.price}</div>
        <div class="course-actions">
          <button class="btn btn--outline btn--sm bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" 
                  onclick="toggleBookmark(${course.id})">
            ${isBookmarked ? '📚' : '🔖'}
          </button>
          <button class="btn btn--primary btn--sm" onclick="showCourseDetails(${course.id})">
            ${isEnrolled ? 'Continue' : 'View Details'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderLearningPaths() {
  const learningPathsContainer = document.getElementById('learningPaths');
  if (!learningPathsContainer) return;
  
  const pathsHTML = Object.entries(learningPaths).map(([key, path]) => {
    const matchScore = calculatePathMatch(path);
    return `
      <div class="learning-path-card" data-path="${key}">
        <h4 class="path-title">${path.title}</h4>
        <p class="path-duration">📅 ${path.duration} • Match: ${matchScore}%</p>
        <div class="path-skills">
          <strong>Skills Outcome:</strong>
          <div class="skills-tags">
            ${path.skills_outcome.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>
        <div class="path-career-options">
          <strong>Career Options:</strong>
          <p>${path.career_options.join(', ')}</p>
        </div>
        <div class="path-salary">
          <strong>Salary Range:</strong> ${path.salary_range}
        </div>
        <button class="btn btn--primary" onclick="selectLearningPath('${key}')">
          🚀 Start Learning Path
        </button>
      </div>
    `;
  }).join('');
  
  learningPathsContainer.innerHTML = pathsHTML;
}

function calculatePathMatch(path) {
  let matchScore = 0;
  
  // Domain relevance
  if (selectedDomain) {
    const domainKeywords = {
      technology: ['web', 'developer', 'data', 'ai'],
      healthcare: ['healthcare', 'medical', 'nursing'],
      manufacturing: ['manufacturing', 'quality', 'automation']
    };
    
    const pathTitle = path.title.toLowerCase();
    const keywords = domainKeywords[selectedDomain] || [];
    
    if (keywords.some(keyword => pathTitle.includes(keyword))) {
      matchScore += 40;
    }
  }
  
  // Skill alignment
  const userSkillNames = userSkills.map(s => s.name.toLowerCase());
  const skillMatches = path.skills_outcome.filter(skill => 
    userSkillNames.some(userSkill => 
      userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
    )
  ).length;
  
  matchScore += (skillMatches / path.skills_outcome.length) * 30;
  
  // NSQF progression
  const currentNSQF = Math.min(Math.floor(skillPoints / 100) + 1, 5);
  const pathCourses = path.courses.map(courseId => {
    const allCourses = getAllCourses();
    return allCourses.find(c => c.id === courseId);
  }).filter(Boolean);
  
  const averageNSQF = pathCourses.reduce((sum, course) => sum + course.nsqf_level, 0) / pathCourses.length;
  
  if (Math.abs(averageNSQF - currentNSQF) <= 1) {
    matchScore += 30;
  } else if (Math.abs(averageNSQF - currentNSQF) <= 2) {
    matchScore += 15;
  }
  
  return Math.min(Math.round(matchScore), 100);
}

function showCourseDetails(courseId) {
  const allCourses = getAllCourses();
  const course = allCourses.find(c => c.id === courseId);
  if (!course) return;
  
  const reviews = courseReviews.filter(review => review.course_id === courseId);
  const isBookmarked = bookmarkedCourses.includes(courseId);
  const isEnrolled = enrolledCourses.includes(courseId);
  
  const modalContent = `
    <div class="course-detail-header">
      <h2 class="course-detail-title">${course.title}</h2>
      <p class="course-detail-instructor">by ${course.instructor}</p>
    </div>
    
    <div class="course-detail-stats">
      <div class="course-stat">
        <span class="course-stat-number">${course.rating}</span>
        <span class="course-stat-label">Rating</span>
      </div>
      <div class="course-stat">
        <span class="course-stat-number">${course.students.toLocaleString()}</span>
        <span class="course-stat-label">Students</span>
      </div>
      <div class="course-stat">
        <span class="course-stat-number">${course.duration}</span>
        <span class="course-stat-label">Duration</span>
      </div>
      <div class="course-stat">
        <span class="course-stat-number">NSQF ${course.nsqf_level}</span>
        <span class="course-stat-label">Level</span>
      </div>
    </div>
    
    <div class="course-detail-tabs">
      <button class="course-tab active" onclick="switchCourseTab('overview', this)">Overview</button>
      <button class="course-tab" onclick="switchCourseTab('syllabus', this)">Syllabus</button>
      <button class="course-tab" onclick="switchCourseTab('prerequisites', this)">Prerequisites</button>
      <button class="course-tab" onclick="switchCourseTab('reviews', this)">Reviews</button>
    </div>
    
    <div class="course-tab-content" id="courseTabContent">
      <div id="overview-content">
        <h4>Course Description</h4>
        <p>${course.description}</p>
        
        <h4>Skills You'll Learn</h4>
        <div class="skills-tags">
          ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
        
        <h4>Certification & Benefits</h4>
        <ul>
          <li>📜 ${course.certificate}</li>
          <li>🎥 ${course.preview_video} Preview</li>
          ${course.job_assistance ? '<li>💼 Job Placement Assistance</li>' : ''}
        </ul>
      </div>
    </div>
  `;
  
  document.getElementById('courseModalContent').innerHTML = modalContent;
  document.getElementById('courseModal').style.display = 'flex';
  
  // Update modal buttons
  const bookmarkBtn = document.getElementById('bookmarkCourse');
  const enrollBtn = document.getElementById('enrollCourse');
  
  bookmarkBtn.innerHTML = isBookmarked ? '📚 Bookmarked' : '🔖 Bookmark';
  bookmarkBtn.onclick = () => toggleBookmark(courseId);
  
  enrollBtn.innerHTML = isEnrolled ? '📚 Continue Learning' : `🚀 Enroll Now (${course.price})`;
  enrollBtn.onclick = () => enrollInCourse(courseId);
  
  // Store current course for tab switching
  window.currentCourseDetails = course;
  window.currentCourseReviews = reviews;
}

function switchCourseTab(tab, buttonElement) {
  // Update active tab
  document.querySelectorAll('.course-tab').forEach(btn => btn.classList.remove('active'));
  buttonElement.classList.add('active');
  
  const course = window.currentCourseDetails;
  const reviews = window.currentCourseReviews;
  const contentContainer = document.getElementById('courseTabContent');
  
  let content = '';
  
  switch (tab) {
    case 'overview':
      content = `
        <div id="overview-content">
          <h4>Course Description</h4>
          <p>${course.description}</p>
          
          <h4>Skills You'll Learn</h4>
          <div class="skills-tags">
            ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
          
          <h4>Certification & Benefits</h4>
          <ul>
            <li>📜 ${course.certificate}</li>
            <li>🎥 ${course.preview_video} Preview</li>
            ${course.job_assistance ? '<li>💼 Job Placement Assistance</li>' : ''}
          </ul>
        </div>
      `;
      break;
      
    case 'syllabus':
      content = `
        <div>
          <h4>Course Curriculum</h4>
          <ul class="prerequisites-list">
            ${course.syllabus.map((topic, index) => 
              `<li>Module ${index + 1}: ${topic}</li>`
            ).join('')}
          </ul>
        </div>
      `;
      break;
      
    case 'prerequisites':
      content = `
        <div>
          <h4>Prerequisites</h4>
          <ul class="prerequisites-list">
            ${course.prerequisites.map(prereq => `<li>${prereq}</li>`).join('')}
          </ul>
        </div>
      `;
      break;
      
    case 'reviews':
      content = `
        <div>
          <h4>Student Reviews</h4>
          <div class="course-reviews">
            ${reviews.length > 0 ? reviews.map(review => `
              <div class="review-item">
                <div class="review-header">
                  <span class="review-author">${review.student}</span>
                  <span class="review-rating">${'⭐'.repeat(review.rating)}</span>
                </div>
                <p class="review-text">${review.review}</p>
              </div>
            `).join('') : '<p>No reviews yet. Be the first to review this course!</p>'}
          </div>
        </div>
      `;
      break;
  }
  
  contentContainer.innerHTML = content;
}

function toggleBookmark(courseId) {
  const index = bookmarkedCourses.indexOf(courseId);
  if (index > -1) {
    bookmarkedCourses.splice(index, 1);
  } else {
    bookmarkedCourses.push(courseId);
  }
  
  // Update UI
  const bookmarkBtns = document.querySelectorAll(`[data-course-id="${courseId}"] .bookmark-btn`);
  bookmarkBtns.forEach(btn => {
    const isBookmarked = bookmarkedCourses.includes(courseId);
    btn.innerHTML = isBookmarked ? '📚' : '🔖';
    btn.classList.toggle('bookmarked', isBookmarked);
  });
  
  // Update modal button if open
  const modalBookmarkBtn = document.getElementById('bookmarkCourse');
  if (modalBookmarkBtn) {
    const isBookmarked = bookmarkedCourses.includes(courseId);
    modalBookmarkBtn.innerHTML = isBookmarked ? '📚 Bookmarked' : '🔖 Bookmark';
  }
}

function enrollInCourse(courseId) {
  if (!enrolledCourses.includes(courseId)) {
    enrolledCourses.push(courseId);
    
    // Simulate learning progress
    hoursLearned += Math.floor(Math.random() * 10) + 5;
    
    // Check for achievements
    checkAchievements();
    
    alert('🎉 Successfully enrolled in the course! Your learning journey begins now.');
    
    // Update UI
    renderDashboardCourseRecommendations();
    updateLearningProgress();
  }
  
  // Close modal
  document.getElementById('courseModal').style.display = 'none';
}

function selectLearningPath(pathKey) {
  const path = learningPaths[pathKey];
  const pathCourses = path.courses.map(courseId => {
    const allCourses = getAllCourses();
    return allCourses.find(c => c.id === courseId);
  }).filter(Boolean);
  
  const confirmMsg = `Start the "${path.title}" learning path?

This includes ${pathCourses.length} courses:
${pathCourses.map(c => '• ' + c.title).join('\n')}

Estimated duration: ${path.duration}
Salary range: ${path.salary_range}`;
  
  if (confirm(confirmMsg)) {
    // Enroll in all courses in the path
    path.courses.forEach(courseId => {
      if (!enrolledCourses.includes(courseId)) {
        enrolledCourses.push(courseId);
      }
    });
    
    hoursLearned += Math.floor(Math.random() * 20) + 10;
    checkAchievements();
    
    alert(`🚀 Successfully enrolled in the ${path.title} learning path! Check your dashboard to track progress.`);
    
    renderDashboardCourseRecommendations();
    updateLearningProgress();
  }
}

function checkAchievements() {
  const newAchievements = [];
  
  // Check each achievement
  achievementsBadges.forEach(badge => {
    if (badge.earned || userAchievements.includes(badge.id)) return;
    
    let earned = false;
    
    switch (badge.id) {
      case 1: // Quick Learner
        // Simulate quick completion
        if (enrolledCourses.length > 0 && Math.random() > 0.7) {
          earned = true;
        }
        break;
      case 2: // Skill Master
        if (userSkills.some(skill => skill.level === 3)) {
          earned = true;
        }
        break;
      case 3: // Course Collector
        if (completedCourses.length >= 5) {
          earned = true;
        }
        break;
      case 4: // NSQF Climber
        if (skillPoints >= 200) {
          earned = true;
        }
        break;
      case 8: // First Steps
        if (enrolledCourses.length > 0) {
          earned = true;
        }
        break;
    }
    
    if (earned) {
      badge.earned = true;
      userAchievements.push(badge.id);
      skillPoints += badge.points;
      newAchievements.push(badge);
    }
  });
  
  // Show achievement notifications
  if (newAchievements.length > 0) {
    const achievementMsg = newAchievements.map(badge => 
      `🏆 ${badge.icon} ${badge.name}\n+${badge.points} points!`
    ).join('\n\n');
    
    setTimeout(() => {
      alert(`New Achievement${newAchievements.length > 1 ? 's' : ''} Unlocked!\n\n${achievementMsg}`);
    }, 1000);
  }
  
  calculateSkillPoints();
}

// Utility Functions
function translate(key) {
  return translations[key] ? translations[key][isHindi ? 'hi' : 'en'] : key;
}

// Navigation history stack
let navigationHistory = [];

function showSection(sectionId) {
  // Add current section to history if it's not the same as the target
  const currentSection = document.querySelector('.section[style*="block"]') || document.getElementById('homepage');
  if (currentSection && currentSection.id !== sectionId) {
    navigationHistory.push(currentSection.id);
  }
  
  document.querySelectorAll('.section').forEach(section => {
    section.style.display = 'none';
  });
  document.getElementById('homepage').style.display = 'none';
  const section = document.getElementById(sectionId);
  if (section) {
    section.style.display = 'block';
    section.classList.add('fade-in');
  }
}

function goBack() {
  if (navigationHistory.length > 0) {
    const previousSection = navigationHistory.pop();
    showSection(previousSection);
  } else {
    showSection('homepage');
  }
}

function updateProgressBar(progressId, current, total) {
  const progressBar = document.getElementById(progressId);
  if (progressBar) {
    const percentage = (current / total) * 100;
    progressBar.style.width = `${percentage}%`;
  }
}

function calculateSkillPoints() {
  let points = 0;
  
  // Points from psychometric test
  if (psychometricResults) {
    points += psychometricResults.score * 10;
  }
  
  // Points from domain test
  if (domainResults) {
    points += domainResults.score * 15;
  }
  
  // Points from skills
  userSkills.forEach(skill => {
    points += skill.level * 20;
  });
  
  skillPoints = points;
  
  const pointsElement = document.getElementById('skillPoints');
  if (pointsElement) {
    pointsElement.textContent = skillPoints;
  }
}

// Psychometric Test Functions
function renderPsychometricQuestion() {
  const question = psychometricQuestions[currentPsychometricQuestion];
  document.getElementById('psychometricQuestion').textContent = question.question;
  document.getElementById('currentQuestion').textContent = currentPsychometricQuestion + 1;
  
  const optionsContainer = document.getElementById('psychometricOptions');
  optionsContainer.innerHTML = '';
  
  if (question.type === 'multiple_choice') {
    question.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.className = 'option';
      button.textContent = option;
      button.onclick = () => selectPsychometricOption(index);
      optionsContainer.appendChild(button);
    });
  } else if (question.type === 'rating') {
    const ratingContainer = document.createElement('div');
    ratingContainer.className = 'rating-container';
    
    for (let i = 1; i <= question.scale; i++) {
      const ratingButton = document.createElement('button');
      ratingButton.className = 'rating-option';
      ratingButton.textContent = i;
      ratingButton.onclick = () => selectPsychometricOption(i - 1);
      ratingContainer.appendChild(ratingButton);
    }
    
    optionsContainer.appendChild(ratingContainer);
  }
  
  updateProgressBar('psychometricProgress', currentPsychometricQuestion + 1, psychometricQuestions.length);
  updatePsychometricNavigation();
}

function selectPsychometricOption(optionIndex) {
  // Remove previous selection
  document.querySelectorAll('#psychometricOptions .option, #psychometricOptions .rating-option').forEach(el => {
    el.classList.remove('selected');
  });
  
  // Mark current selection
  const selectedElement = document.querySelectorAll('#psychometricOptions .option, #psychometricOptions .rating-option')[optionIndex];
  if (selectedElement) {
    selectedElement.classList.add('selected');
  }
  
  // Store answer
  psychometricAnswers[currentPsychometricQuestion] = optionIndex;
  
  // Enable next button
  document.getElementById('nextPsychometric').disabled = false;
}

function updatePsychometricNavigation() {
  const prevBtn = document.getElementById('prevPsychometric');
  const nextBtn = document.getElementById('nextPsychometric');
  
  prevBtn.disabled = currentPsychometricQuestion === 0;
  nextBtn.disabled = psychometricAnswers[currentPsychometricQuestion] === undefined;
  
  if (currentPsychometricQuestion === psychometricQuestions.length - 1) {
    nextBtn.textContent = 'Complete Test';
  } else {
    nextBtn.textContent = 'Next';
  }
}

function calculatePsychometricResults() {
  let score = 0;
  let categoryScores = {};
  
  psychometricQuestions.forEach((question, index) => {
    const answer = psychometricAnswers[index];
    if (answer !== undefined) {
      if (question.type === 'rating') {
        score += answer + 1;
      } else {
        score += answer + 1;
      }
      
      if (!categoryScores[question.category]) {
        categoryScores[question.category] = 0;
      }
      categoryScores[question.category] += answer + 1;
    }
  });
  
  const maxScore = psychometricQuestions.reduce((sum, q) => {
    return sum + (q.type === 'rating' ? q.scale : q.options.length);
  }, 0);
  
  const percentageScore = Math.round((score / maxScore) * 100);
  
  // Generate personality insights
  const insights = generatePersonalityInsights(categoryScores);
  
  psychometricResults = {
    score: percentageScore,
    categoryScores,
    insights,
    totalQuestions: psychometricQuestions.length,
    answeredQuestions: psychometricAnswers.filter(a => a !== undefined).length
  };
  
  return psychometricResults;
}

function generatePersonalityInsights(categoryScores) {
  const insights = [];
  
  // Work Style Analysis
  if (categoryScores.work_style >= 3) {
    insights.push({
      title: "Collaborative Worker",
      description: "You thrive in team environments and enjoy working with people to achieve common goals."
    });
  } else {
    insights.push({
      title: "Independent Thinker",
      description: "You prefer working independently and are comfortable with data-driven or analytical tasks."
    });
  }
  
  // Learning Attitude
  if (categoryScores.learning_attitude >= 3) {
    insights.push({
      title: "Growth Mindset",
      description: "You have a positive attitude towards learning and are excited by new challenges."
    });
  }
  
  // Problem Solving
  if (categoryScores.problem_solving >= 3) {
    insights.push({
      title: "Strategic Problem Solver",
      description: "You approach problems methodically and prefer logical, structured solutions."
    });
  }
  
  return insights;
}

// Domain Test Functions
function renderDomainQuestion() {
  const questions = domainTests[selectedDomain];
  const question = questions[currentDomainQuestion];
  
  document.getElementById('domainQuestion').textContent = question.question;
  document.getElementById('currentDomainQuestion').textContent = currentDomainQuestion + 1;
  document.getElementById('totalDomainQuestions').textContent = questions.length;
  
  const optionsContainer = document.getElementById('domainOptions');
  optionsContainer.innerHTML = '';
  
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option';
    button.textContent = option;
    button.onclick = () => selectDomainOption(index);
    optionsContainer.appendChild(button);
  });
  
  updateProgressBar('domainProgress', currentDomainQuestion + 1, questions.length);
  updateDomainNavigation();
}

function selectDomainOption(optionIndex) {
  // Remove previous selection
  document.querySelectorAll('#domainOptions .option').forEach(el => {
    el.classList.remove('selected');
  });
  
  // Mark current selection
  const selectedElement = document.querySelectorAll('#domainOptions .option')[optionIndex];
  if (selectedElement) {
    selectedElement.classList.add('selected');
  }
  
  // Store answer
  domainAnswers[currentDomainQuestion] = optionIndex;
  
  // Enable next button
  document.getElementById('nextDomain').disabled = false;
}

function updateDomainNavigation() {
  const prevBtn = document.getElementById('prevDomain');
  const nextBtn = document.getElementById('nextDomain');
  const questions = domainTests[selectedDomain];
  
  prevBtn.disabled = currentDomainQuestion === 0;
  nextBtn.disabled = domainAnswers[currentDomainQuestion] === undefined;
  
  if (currentDomainQuestion === questions.length - 1) {
    nextBtn.textContent = 'Complete Test';
  } else {
    nextBtn.textContent = 'Next';
  }
}

function calculateDomainResults() {
  const questions = domainTests[selectedDomain];
  let correctAnswers = 0;
  
  questions.forEach((question, index) => {
    if (domainAnswers[index] === question.correct) {
      correctAnswers++;
    }
  });
  
  const percentageScore = Math.round((correctAnswers / questions.length) * 100);
  
  domainResults = {
    score: percentageScore,
    correctAnswers,
    totalQuestions: questions.length,
    domain: selectedDomain,
    level: getDomainLevel(percentageScore)
  };
  
  return domainResults;
}

function getDomainLevel(score) {
  if (score >= 80) return 'Expert';
  if (score >= 60) return 'Intermediate';
  if (score >= 40) return 'Beginner';
  return 'Novice';
}

// Profile Building Functions
function initializeSkillsMatrix() {
  const skillsMatrix = document.getElementById('skillsMatrix');
  skillsMatrix.innerHTML = '';
  
  // Default skills based on domain
  let defaultSkills = [];
  if (selectedDomain === 'technology') {
    defaultSkills = ['Programming', 'Problem Solving', 'Web Development'];
  } else if (selectedDomain === 'healthcare') {
    defaultSkills = ['Patient Care', 'Communication', 'Medical Knowledge'];
  } else if (selectedDomain === 'manufacturing') {
    defaultSkills = ['Quality Control', 'Technical Skills', 'Safety Protocols'];
  }
  
  defaultSkills.forEach(skillName => {
    addSkillToMatrix(skillName, 1);
  });
}

function addSkillToMatrix(skillName, level = 1) {
  const skillsMatrix = document.getElementById('skillsMatrix');
  
  // Check if skill already exists
  const existingSkill = userSkills.find(s => s.name === skillName);
  if (existingSkill) {
    return;
  }
  
  const skillItem = document.createElement('div');
  skillItem.className = 'skill-item';
  
  const skillNameSpan = document.createElement('span');
  skillNameSpan.className = 'skill-name';
  skillNameSpan.textContent = skillName;
  
  const skillLevel = document.createElement('div');
  skillLevel.className = 'skill-level';
  
  for (let i = 1; i <= 3; i++) {
    const dot = document.createElement('div');
    dot.className = `level-dot ${i <= level ? 'active' : ''}`;
    dot.onclick = () => updateSkillLevel(skillName, i);
    skillLevel.appendChild(dot);
  }
  
  skillItem.appendChild(skillNameSpan);
  skillItem.appendChild(skillLevel);
  skillsMatrix.appendChild(skillItem);
  
  // Add to userSkills array
  userSkills.push({ name: skillName, level });
}

function updateSkillLevel(skillName, newLevel) {
  const skill = userSkills.find(s => s.name === skillName);
  if (skill) {
    skill.level = newLevel;
  }
  
  // Update visual dots
  const skillItems = document.querySelectorAll('.skill-item');
  skillItems.forEach(item => {
    const nameSpan = item.querySelector('.skill-name');
    if (nameSpan.textContent === skillName) {
      const dots = item.querySelectorAll('.level-dot');
      dots.forEach((dot, index) => {
        if (index + 1 <= newLevel) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }
  });
  
  calculateSkillPoints();
}

// Dashboard Functions
function generateRecommendations() {
  const recommendations = [];
  
  // Learning path recommendations
  if (psychometricResults && domainResults) {
    if (domainResults.score < 60) {
      recommendations.push({
        type: 'course',
        title: `Improve ${selectedDomain} fundamentals`,
        description: `Based on your domain test, we recommend strengthening your foundation in ${selectedDomain}.`
      });
    }
    
    if (psychometricResults.categoryScores.digital_literacy < 3) {
      recommendations.push({
        type: 'skill',
        title: 'Digital Literacy Enhancement',
        description: 'Improve your comfort with digital tools and technologies.'
      });
    }
    
    // NSQF progression recommendation
    const currentLevel = Math.min(Math.floor(skillPoints / 100) + 1, 5);
    recommendations.push({
      type: 'certification',
      title: `NSQF Level ${currentLevel + 1} Certification`,
      description: `You're ready to advance to the next NSQF certification level.`
    });
  }
  
  return recommendations;
}

function renderCourseRecommendationSystem() {
  const recommendedCourses = getRecommendedCourses();
  const filteredCourses = filterAndSortCourses(recommendedCourses);
  
  const courseGrid = document.getElementById('courseGrid');
  if (courseGrid) {
    courseGrid.innerHTML = filteredCourses.map(course => renderCourseCard(course)).join('');
  }
  
  renderLearningPaths();
}

function renderDashboardCourseRecommendations() {
  const recommendedCourses = getRecommendedCourses().slice(0, 4);
  const container = document.getElementById('dashboardCourseRecommendations');
  
  if (container) {
    container.innerHTML = recommendedCourses.map(course => `
      <div class="dashboard-course-item" onclick="showCourseDetails(${course.id})">
        <div class="dashboard-course-info">
          <h5 class="dashboard-course-title">${course.title}</h5>
          <div class="dashboard-course-meta">
            <span class="dashboard-course-rating">⭐ ${course.rating}</span>
            <span>•</span>
            <span>${course.level}</span>
            <span>•</span>
            <span>${course.duration}</span>
          </div>
        </div>
        <div class="course-price">${course.price}</div>
      </div>
    `).join('');
  }
}

function renderAchievements() {
  const container = document.getElementById('achievementsList');
  if (container) {
    container.innerHTML = achievementsBadges.map(badge => `
      <div class="achievement-item ${badge.earned ? 'earned' : ''}">
        <div class="achievement-icon">${badge.icon}</div>
        <div class="achievement-name">${badge.name}</div>
        <div class="achievement-points">+${badge.points} pts</div>
      </div>
    `).join('');
  }
}

function updateLearningProgress() {
  // Update course completion stats
  document.getElementById('coursesCompleted').textContent = completedCourses.length;
  document.getElementById('hoursLearned').textContent = hoursLearned;
  document.getElementById('certificatesEarned').textContent = Math.floor(completedCourses.length * 0.8);
  
  // Update learning streak
  learningStreak = Math.floor(hoursLearned / 2) + enrolledCourses.length;
  document.getElementById('learningStreak').textContent = learningStreak;
}

function initializeThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
  
  themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
  
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-color-scheme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    themeToggle.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
  });
}

function renderDashboard() {
  calculateSkillPoints();
  renderNSQFProgress();
  renderDashboardCourseRecommendations();
  renderAchievements();
  updateLearningProgress();
  renderRecommendations();
  renderJobOpportunities();
  renderInternshipOpportunities();
  renderMentors();
  renderSkillChart();
}

function renderNSQFProgress() {
  const nsqfContainer = document.getElementById('nsqfProgress');
  const currentLevel = Math.min(Math.floor(skillPoints / 100) + 1, 5);
  
  nsqfContainer.innerHTML = '';
  
  nsqfLevels.forEach(level => {
    const levelDiv = document.createElement('div');
    levelDiv.className = 'nsqf-level';
    
    if (level.level < currentLevel) {
      levelDiv.classList.add('completed');
    } else if (level.level === currentLevel) {
      levelDiv.classList.add('current');
    }
    
    levelDiv.innerHTML = `
      <div class="level-number">${level.level}</div>
      <div class="level-info">
        <h4>${level.title}</h4>
        <p>${level.description}</p>
      </div>
    `;
    
    nsqfContainer.appendChild(levelDiv);
  });
}

function renderRecommendations() {
  const recommendationsContainer = document.getElementById('recommendations');
  const recommendations = generateRecommendations();
  
  recommendationsContainer.innerHTML = '';
  
  recommendations.forEach(rec => {
    const recDiv = document.createElement('div');
    recDiv.className = 'recommendation-item';
    recDiv.innerHTML = `
      <h4>${rec.title}</h4>
      <p>${rec.description}</p>
    `;
    recommendationsContainer.appendChild(recDiv);
  });
}

function renderJobOpportunities() {
  const jobsContainer = document.getElementById('jobOpportunities');
  const currentNSQF = Math.min(Math.floor(skillPoints / 100) + 1, 5);
  
  // Filter jobs based on user's NSQF level and domain
  const relevantJobs = jobOpportunities.filter(job => {
    const levelMatch = job.nsqf_level <= currentNSQF + 1;
    const domainMatch = selectedDomain ? 
      (selectedDomain === 'technology' && job.title.toLowerCase().includes('software')) ||
      (selectedDomain === 'healthcare' && job.title.toLowerCase().includes('healthcare')) ||
      (selectedDomain === 'manufacturing' && job.title.toLowerCase().includes('manufacturing')) ||
      (selectedDomain === 'technology' && job.title.toLowerCase().includes('digital'))
      : true;
    return levelMatch && domainMatch;
  });
  
  jobsContainer.innerHTML = '';
  
  relevantJobs.slice(0, 3).forEach(job => {
    const jobDiv = document.createElement('div');
    jobDiv.className = 'opportunity-item';
    jobDiv.innerHTML = `
      <div class="opportunity-header">
        <h4 class="opportunity-title">${job.title}</h4>
        <span class="status status--info">NSQF ${job.nsqf_level}</span>
      </div>
      <p class="opportunity-company">${job.company} • ${job.location}</p>
      <div class="opportunity-details">
        <span>${job.type}</span>
        <span>${job.experience}</span>
      </div>
      <div class="opportunity-skills">
        <strong>Required Skills:</strong>
        <div class="skills-tags">
          ${job.skills_required.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
      </div>
    `;
    jobsContainer.appendChild(jobDiv);
  });
}

function renderInternshipOpportunities() {
  const internshipsContainer = document.getElementById('internshipOpportunities');
  
  // Filter internships based on domain
  const relevantInternships = internshipOpportunities.filter(internship => {
    if (!selectedDomain) return true;
    return (selectedDomain === 'technology' && internship.title.toLowerCase().includes('web')) ||
           (selectedDomain === 'healthcare' && internship.title.toLowerCase().includes('healthcare')) ||
           (selectedDomain === 'technology' && internship.title.toLowerCase().includes('digital'));
  });
  
  internshipsContainer.innerHTML = '';
  
  relevantInternships.slice(0, 2).forEach(internship => {
    const internshipDiv = document.createElement('div');
    internshipDiv.className = 'opportunity-item';
    internshipDiv.innerHTML = `
      <div class="opportunity-header">
        <h4 class="opportunity-title">${internship.title}</h4>
        <span class="status status--success">${internship.stipend}</span>
      </div>
      <p class="opportunity-company">${internship.company} • ${internship.location}</p>
      <div class="opportunity-details">
        <span>${internship.duration}</span>
      </div>
      <div class="opportunity-skills">
        <strong>Required Skills:</strong>
        <div class="skills-tags">
          ${internship.skills_required.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
      </div>
    `;
    internshipsContainer.appendChild(internshipDiv);
  });
}

function renderMentors() {
  const mentorsContainer = document.getElementById('mentorList');
  
  // Filter mentors based on domain
  const relevantMentors = mentors.filter(mentor => {
    if (!selectedDomain) return true;
    return mentor.expertise.some(exp => 
      (selectedDomain === 'technology' && (exp.includes('Software') || exp.includes('AI'))) ||
      (selectedDomain === 'healthcare' && exp.includes('Healthcare')) ||
      (selectedDomain === 'manufacturing' && exp.includes('Manufacturing'))
    );
  });
  
  mentorsContainer.innerHTML = '';
  
  relevantMentors.slice(0, 3).forEach(mentor => {
    const mentorDiv = document.createElement('div');
    mentorDiv.className = 'mentor-item';
    mentorDiv.innerHTML = `
      <div class="mentor-header">
        <h4 class="mentor-name">${mentor.name}</h4>
        <div class="mentor-rating">
          <span>⭐ ${mentor.rating}</span>
        </div>
      </div>
      <p class="mentor-experience">${mentor.experience} experience • ${mentor.specialization}</p>
      <div class="mentor-expertise">
        <strong>Expertise:</strong>
        <div class="skills-tags">
          ${mentor.expertise.map(exp => `<span class="skill-tag">${exp}</span>`).join('')}
        </div>
      </div>
      <p style="font-size: 12px; color: var(--color-text-secondary); margin-top: 8px;">Available: ${mentor.availability}</p>
    `;
    mentorsContainer.appendChild(mentorDiv);
  });
}

function renderSkillChart() {
  const ctx = document.getElementById('skillChart')?.getContext('2d');
  if (!ctx || userSkills.length === 0) return;
  
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: userSkills.map(skill => skill.name),
      datasets: [{
        label: 'Skill Level',
        data: userSkills.map(skill => skill.level),
        backgroundColor: 'rgba(33, 128, 141, 0.2)',
        borderColor: 'rgba(33, 128, 141, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(33, 128, 141, 1)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          max: 3,
          ticks: {
            stepSize: 1
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

// Analytics Dashboard Functions
function renderTrainerDashboard() {
  const ctx = document.getElementById('cohortChart')?.getContext('2d');
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [{
        label: 'Student Progress',
        data: [85, 92, 78, 88],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

function renderPolicymakerDashboard() {
  const ctx = document.getElementById('skillGapChart')?.getContext('2d');
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Technology', 'Healthcare', 'Manufacturing', 'Agriculture'],
      datasets: [{
        data: [35, 25, 20, 20],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

// Modal Functions
function showResultsModal(title, content) {
  document.getElementById('resultsTitle').textContent = title;
  document.getElementById('resultsContent').innerHTML = content;
  document.getElementById('resultsModal').style.display = 'flex';
}

function hideResultsModal() {
  document.getElementById('resultsModal').style.display = 'none';
}

function closeCourseModal() {
  document.getElementById('courseModal').style.display = 'none';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Language toggle
  document.getElementById('langToggle')?.addEventListener('click', function() {
    isHindi = !isHindi;
    this.textContent = isHindi ? 'English' : 'हिन्दी';
    // Update UI text (simplified implementation)
  });
  
  // User type selection
  document.querySelectorAll('.user-type-card').forEach(card => {
    card.addEventListener('click', function() {
      const userType = this.dataset.userType;
      currentUserType = userType;
      
      if (userType === 'learner') {
        showSection('registration');
      } else if (userType === 'trainer') {
        showSection('trainer-dashboard');
        setTimeout(renderTrainerDashboard, 100);
      } else if (userType === 'policymaker') {
        showSection('policymaker-dashboard');
        setTimeout(renderPolicymakerDashboard, 100);
      }
    });
  });
  
  // Registration form
  document.getElementById('registrationForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    currentUser = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      age: parseInt(document.getElementById('age').value),
      education: document.getElementById('education').value,
      state: document.getElementById('state').value,
      city: document.getElementById('city').value
    };
    
    // Show profile button
    document.getElementById('profileBtn').style.display = 'block';
    
    // Start psychometric test
    showSection('psychometric-test');
    renderPsychometricQuestion();
  });
  
  // Psychometric test navigation
  document.getElementById('nextPsychometric')?.addEventListener('click', function() {
    if (currentPsychometricQuestion < psychometricQuestions.length - 1) {
      currentPsychometricQuestion++;
      renderPsychometricQuestion();
    } else {
      // Complete psychometric test
      const results = calculatePsychometricResults();
      const resultsContent = `
        <div class="results-summary">
          <div class="score-display">${results.score}%</div>
          <p>Aptitude Assessment Score</p>
        </div>
        <div class="personality-insights">
          ${results.insights.map(insight => `
            <div class="insight-item">
              <h4>${insight.title}</h4>
              <p>${insight.description}</p>
            </div>
          `).join('')}
        </div>
      `;
      
      showResultsModal('Psychometric Test Results', resultsContent);
      
      document.getElementById('continueBtn').onclick = () => {
        hideResultsModal();
        showSection('domain-test');
      };
    }
  });
  
  document.getElementById('prevPsychometric')?.addEventListener('click', function() {
    if (currentPsychometricQuestion > 0) {
      currentPsychometricQuestion--;
      renderPsychometricQuestion();
    }
  });
  
  // Domain selection
  document.querySelectorAll('.domain-card').forEach(card => {
    card.addEventListener('click', function() {
      selectedDomain = this.dataset.domain;
      document.getElementById('domainSelection').style.display = 'none';
      document.getElementById('domainTestContainer').style.display = 'block';
      renderDomainQuestion();
    });
  });
  
  // Domain test navigation
  document.getElementById('nextDomain')?.addEventListener('click', function() {
    const questions = domainTests[selectedDomain];
    if (currentDomainQuestion < questions.length - 1) {
      currentDomainQuestion++;
      renderDomainQuestion();
    } else {
      // Complete domain test
      const results = calculateDomainResults();
      const resultsContent = `
        <div class="results-summary">
          <div class="score-display">${results.score}%</div>
          <p>Domain Knowledge Score</p>
          <p>Level: <strong>${results.level}</strong></p>
          <p>Correct Answers: ${results.correctAnswers}/${results.totalQuestions}</p>
        </div>
      `;
      
      showResultsModal('Domain Test Results', resultsContent);
      
      document.getElementById('continueBtn').onclick = () => {
        hideResultsModal();
        showSection('profile-builder');
        initializeSkillsMatrix();
        
        // Update profile summary
        const summary = document.getElementById('profileSummary');
        if (summary && currentUser) {
          summary.innerHTML = `
            <h4>${currentUser.name}</h4>
            <p>${currentUser.email}</p>
            <p>${currentUser.education} • ${currentUser.state}</p>
          `;
        }
      };
    }
  });
  
  document.getElementById('prevDomain')?.addEventListener('click', function() {
    if (currentDomainQuestion > 0) {
      currentDomainQuestion--;
      renderDomainQuestion();
    }
  });
  
  // Add new skill
  document.getElementById('addSkill')?.addEventListener('click', function() {
    const skillName = prompt('Enter skill name:');
    if (skillName && skillName.trim()) {
      addSkillToMatrix(skillName.trim());
      calculateSkillPoints();
    }
  });
  
  // Save profile and go to dashboard
  document.getElementById('saveProfile')?.addEventListener('click', function() {
    // Save career aspirations
    if (currentUser) {
      currentUser.dreamJob = document.getElementById('dreamJob').value;
      currentUser.careerGoals = document.getElementById('careerGoals').value;
      currentUser.workLocation = document.getElementById('workLocation').value;
    }
    
    showSection('dashboard');
    setTimeout(renderDashboard, 100);
  });
  
  // Profile button
  document.getElementById('profileBtn')?.addEventListener('click', function() {
    if (currentUser) {
      showSection('dashboard');
      setTimeout(renderDashboard, 100);
    }
  });
  
  // Modal close
  document.getElementById('closeModal')?.addEventListener('click', hideResultsModal);
  document.getElementById('closeCourseModal')?.addEventListener('click', closeCourseModal);
  
  // Click outside modal to close
  document.getElementById('resultsModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
      hideResultsModal();
    }
  });
  
  document.getElementById('courseModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
      closeCourseModal();
    }
  });
});