/**
 * Centralized Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update your personal details, profile photo, resume PDF, social links,
 * projects, achievements, and contact form endpoint from this single file.
 */

export const portfolioData = {
  personal: {
    brand: 'TEJA',
    name: 'Teja Thanusha',
    initials: 'TT',
    role: 'Computer Science Engineering Student (Artificial Intelligence & Machine Learning)',
    shortRole: 'B.E. CSE — AI & ML',
    year: 'Third Year Undergraduate',
    college: 'Aarupadai Veedu Institute of Technology (AVIT)',
    collegeShort: 'AVIT, Chennai',
    cgpa: '8.3',
    location: 'Chennai, Tamil Nadu, India',
    availability: 'Open to Software & AI/ML Internships',
    heroHeading: "Hi, I'm Teja Thanusha.",
    heroSubtitle: 'Building Intelligent Solutions Through Code & AI.',
    heroDescription:
      "I'm a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building practical applications, exploring emerging technologies, and turning ideas into meaningful digital experiences.",
    /**
     * Profile Photo:
     * 1. Place your actual photograph at `public/images/profile.jpg` (or `.png` / `.webp`).
     * 2. Set `profileImage: '/images/profile.jpg'` below.
     * Until provided, an architectural monogram frame renders cleanly with zero 404 errors.
     */
    profileImage: '',
    /**
     * Resume PDF:
     * Replace `public/resume/Teja-Thanusha-Resume.pdf` with your final resume PDF.
     * Set `available: false` if you ever want to hide resume download buttons temporarily.
     */
    resume: {
      available: true,
      url: '/resume/Teja-Thanusha-Resume.pdf',
      downloadName: 'Teja-Thanusha-Resume.pdf',
    },
  },

  socials: {
    github: {
      label: 'GitHub',
      handle: 'github.com/thanushareddy0204',
      url: 'https://github.com/thanushareddy0204',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/thanusha-reddy-67603a455',
      url: 'https://www.linkedin.com/in/thanusha-reddy-67603a455/',
      isPlaceholder: false,
    },
    email: {
      label: 'Email',
      address: 'your.email@example.com', // Replace with your actual professional email & set isPlaceholder: false
      isPlaceholder: true,
    },
  },

  /**
   * Contact Form Delivery:
   * Leave empty until you connect a real email service (Formspree, Web3Forms, or custom API).
   * Example with Formspree: 'https://formspree.io/f/your-form-id'
   * When left empty, the form validates inputs honestly without faking delivery and offers
   * a copy-draft / mailto fallback plus setup guidance.
   */
  contactFormEndpoint: '',

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    paragraphs: [
      'I am a third-year Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Aarupadai Veedu Institute of Technology (AVIT), Chennai. My core interest lies at the intersection of clean software engineering and intelligent, data-driven systems.',
      'I enjoy building practical web applications that solve real-world problems — from campus management workflows to civic platforms — while continuously strengthening my foundations in algorithms, databases, and machine learning.',
      'I am actively seeking software development, AI/ML, and technology internship opportunities where I can contribute to meaningful products, learn from experienced engineers, and take on challenging technical work.',
    ],
    interests: [
      'Software Development',
      'Artificial Intelligence',
      'Machine Learning',
      'Data Analytics',
      'Intelligent Applications',
    ],
    infoCards: [
      {
        id: 'education',
        icon: 'GraduationCap',
        label: 'Education',
        value: 'B.E. CSE (AI & ML)',
        meta: 'Aarupadai Veedu Institute of Technology (AVIT)',
      },
      {
        id: 'cgpa',
        icon: 'Award',
        label: 'Academic Standing',
        value: '8.3 CGPA',
        meta: 'Currently in Third Year',
      },
      {
        id: 'specialization',
        icon: 'Cpu',
        label: 'Specialization',
        value: 'AI & Machine Learning',
        meta: 'Software Dev & Intelligent Apps',
      },
      {
        id: 'location',
        icon: 'MapPin',
        label: 'Location',
        value: 'Chennai, Tamil Nadu',
        meta: 'India · Open to Internships',
      },
    ],
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      caption: 'Core languages for application logic & data querying',
      icon: 'Code2',
      skills: ['Python', 'Java', 'JavaScript', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      caption: 'Modern component architecture & responsive interfaces',
      icon: 'Layout',
      skills: ['React', 'Vite', 'HTML', 'CSS'],
    },
    {
      id: 'tools',
      title: 'Tools',
      caption: 'Version control, collaboration & rapid prototyping',
      icon: 'Wrench',
      skills: ['Git', 'GitHub', 'Streamlit'],
    },
    {
      id: 'concepts',
      title: 'Core Concepts',
      caption: 'Computer science & intelligent systems foundations',
      icon: 'BrainCircuit',
      skills: [
        'DBMS',
        'Object-Oriented Programming',
        'AI/ML Fundamentals',
        'Problem Solving',
      ],
    },
  ],

  /**
   * Projects Showcase
   * To add a new project, append a new object to this array.
   * - Set `liveUrl` only when an actual deployed URL exists.
   * - Replace `image` with a real screenshot path in `public/images/projects/`.
   */
  projects: [
    {
      id: 'ask-campiko',
      title: 'Ask Campiko',
      tagline: 'Smart Campus Management Copilot',
      status: 'featured',
      statusLabel: 'Featured Project',
      image: '/images/projects/ask-campiko.svg',
      imageAlt: 'Ask Campiko smart campus management application interface preview',
      description:
        'A campus management web application featuring dedicated student and faculty portals to streamline everyday academic workflows and campus information access.',
      highlights: [
        'Separate student and faculty portal views for role-specific workflows',
        'Modules for attendance, timetable, assignments, and leave/on-duty requests',
        'Centralized access to essential campus-related information',
      ],
      technologies: ['React 19', 'Vite', 'JavaScript', 'CSS', 'Lucide React'],
      githubUrl: 'https://github.com/tejathanusha/Askcampiko',
      liveUrl: '', // Add your deployed URL here when available
    },
    {
      id: 'civora',
      title: 'Civora',
      tagline: 'AI-Powered Civic Grievance Management Platform',
      status: 'in-development',
      statusLabel: 'In Development',
      image: '/images/projects/civora.svg',
      imageAlt: 'Civora civic grievance management platform architecture concept preview',
      description:
        'An in-development civic grievance platform being designed to help citizens submit community issues while enabling administrators and field workers to coordinate complaint assignments and status updates.',
      highlights: [
        'Citizen grievance submission workflow currently under active design & build',
        'Planned administrator and field-worker complaint assignment & update tracking',
        'Architecture focused on AI-assisted grievance categorization and triage',
      ],
      technologies: ['In Development', 'Civic Tech', 'Web Platform', 'AI-Assisted Workflow'],
      githubUrl: '', // Add your Civora GitHub repository URL when published
      liveUrl: '',
    },
  ],

  /**
   * Achievements & Certifications
   * Editable placeholder templates — replace `isPlaceholder` with `false` and fill in
   * your real credentials, hackathons, workshops, and accomplishments.
   */
  achievements: [
    {
      id: 'hackathons',
      category: 'Hackathon Participation',
      icon: 'Terminal',
      title: 'Hackathon Entries',
      description:
        'Space reserved for hackathon participation, problem statements tackled, team role, and prototypes built.',
      isPlaceholder: true,
    },
    {
      id: 'workshops',
      category: 'Technical Workshops',
      icon: 'Sparkles',
      title: 'Workshops & Technical Sessions',
      description:
        'Space reserved for hands-on workshops, bootcamps, and technical seminars in AI/ML, software engineering, and data analytics.',
      isPlaceholder: true,
    },
    {
      id: 'certifications',
      category: 'Certifications',
      icon: 'BadgeCheck',
      title: 'Verified Certifications',
      description:
        'Space reserved for completed technical courses and industry certifications along with issuing organizations and credential links.',
      isPlaceholder: true,
    },
    {
      id: 'accomplishments',
      category: 'Technical Accomplishments',
      icon: 'Trophy',
      title: 'Technical Milestones',
      description:
        'Space reserved for notable project demos, coding milestones, and academic technical achievements.',
      isPlaceholder: true,
    },
  ],

  education: [
    {
      id: 'avit-be',
      degree: 'B.E. Computer Science and Engineering — Artificial Intelligence & Machine Learning',
      institution: 'Aarupadai Veedu Institute of Technology (AVIT)',
      location: 'Chennai, Tamil Nadu, India',
      status: 'Currently Pursuing Third Year',
      cgpa: '8.3 CGPA',
      summary:
        'Building a strong foundation in computer science fundamentals, software engineering, database management systems, and applied artificial intelligence & machine learning through coursework and practical projects.',
      focusAreas: [
        'Artificial Intelligence & Machine Learning',
        'Database Management Systems (DBMS)',
        'Object-Oriented Programming',
        'Software Development',
        'Data Analytics',
      ],
    },
  ],
};
