import {
  PersonalInfo,
  RecruiterSnapshot,
  ProjectCaseStudy,
  SkillCategory,
  WorkExperienceItem,
  EducationItem,
  CodingProfileStats,
  CertificationItem,
  AchievementItem,
} from '../types/portfolio';

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION & DATA SOURCE
 * 100% VERIFIED TRUTH AUDIT
 * ============================================================================
 * 
 * CANDIDATE: Nilay Bhamare
 * PRIMARY IDENTITY: Software Developer
 * SPECIALIZATION: Java · Spring Boot · Full Stack
 * BATCH: Final-Year Information Technology (2027 Pass-Out)
 * INSTITUTION: Zeal College of Engineering and Research, Pune (SPPU)
 * ============================================================================
 */

export const personalInfo: PersonalInfo = {
  name: "Nilay Bhamare",
  preferredName: "Nilay",
  role: "Software Developer",
  graduationYear: "2027",
  degreeSummary: "B.E. in Information Technology — 2027 Pass-Out",
  rolePills: [
    "Java & OOP",
    "Spring Boot & REST APIs",
    "React.js & Full-Stack",
    "MySQL & Database Design",
    "Data Structures & Algorithms"
  ],
  tagline: "BUILDING SOFTWARE. SOLVING REAL PROBLEMS.",
  statementWords: [
    "BUILDING SOFTWARE.",
    "SOLVING REAL PROBLEMS."
  ],
  storyHeadline: "I'M BUILDING MY WAY INTO SOFTWARE ENGINEERING.",
  bio: [
    "I'm a final-year Information Technology engineering student graduating in 2027. My focus is on backend development with Java and Spring Boot, relational database design with MySQL, and building responsive full-stack interfaces with React.",
    "During my 6-month developer internship at Kiran Academy, I worked on end-to-end features, wrote Spring Data JPA queries, and integrated REST APIs. Outside coursework, I practice Data Structures & Algorithms daily in Java on LeetCode.",
    "I prefer simple, clean architecture over unnecessary complexity — writing maintainable code, understanding the database queries behind the ORM, and building software that solves concrete problems."
  ],
  location: "Pune, Maharashtra, India",
  email: "nilaybhamareclg@gmail.com",
  phone: "+91-8275273472",
  availability: "Available for 2027 Full-Time Software Developer Roles & Internships",
  statusBadge: "Active Candidate — 2027 Batch",
  social: {
    github: "https://github.com/Nilay2214",
    linkedin: "https://www.linkedin.com/in/nilay-bhamare",
    leetcode: "https://leetcode.com/u/nilaybhamare/",
    email: "mailto:nilaybhamareclg@gmail.com",
    phone: "+918275273472",
    resumeUrl: "/resume.pdf",
  },
  images: {
    hero: "/images/nilay_hero.png",
    secondary: {
      src: "/images/secondary-placeholder.webp",
      enabled: false,
      alt: "Nilay Bhamare — Engineering Workspace & Development",
    },
  },
  resumeDownloadName: "Nilay_Bhamare_Resume_2027.pdf",
  currentlyBuilding: "Full-Stack Web Applications & Algorithmic Practice in Java",
  currentlyLearning: "System Design Fundamentals, Spring Security & Cloud Deployment",
  currentFocus: "Core Java Backend Development, Relational Database Design & DSA",
  careerGoal: "Contribute as a high-impact Software Developer in an engineering team with strong development standards.",
  careerTarget: "Software Developer Opportunities · 2027",
};

export const recruiterSnapshot: RecruiterSnapshot = {
  targetRoles: [
    "Software Developer",
    "Software Engineer",
    "Java / Backend Developer",
    "Full-Stack Developer",
    "Associate Software Engineer"
  ],
  graduationYear: "2027",
  availabilityDate: "Immediate / 2027 Batch",
  degreeSummary: "B.E. in Information Technology (2023 — 2027)",
  collegeName: "Zeal College of Engineering and Research, Pune",
  universityName: "Savitribai Phule Pune University (SPPU)",
  coreStrengths: [
    "Solid Java & Object-Oriented Programming (OOP) foundation with clean design principles",
    "Hands-on experience building REST APIs with Spring Boot, Spring Data JPA, and Hibernate",
    "Full-stack web application development using React.js, Tailwind CSS, and MySQL",
    "6-month Full-Stack Developer internship experience delivering frontend & backend features",
    "Strong CS fundamentals: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks"
  ],
  primaryLanguages: ["Java", "JavaScript", "Python", "SQL", "HTML5", "CSS3"],
  primaryFrameworks: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "React.js", "Tailwind CSS"],
  primaryDatabases: ["MySQL", "PostgreSQL", "MongoDB"],
  coreCompetencies: [
    "RESTful API Development & Integration",
    "Relational Database Modeling & MySQL",
    "Component-Based Frontend Architecture",
    "Object-Oriented Programming (OOP)",
    "Data Structures & Algorithms (DSA)",
    "Git Version Control & Agile Collaboration"
  ],
  quickNote: "2027 IT engineering undergraduate with 6 months internship experience, solid Java/Spring Boot backend skills, and active DSA problem-solving discipline."
};

/**
 * TECHNICAL SKILLS — CHAPTER 02 / CRAFT
 */
export const skillCategories: SkillCategory[] = [
  {
    title: "Java & Core Architecture",
    chapterNumber: "01",
    description: "Core OOP foundations, multithreading, memory management, and enterprise backend engineering.",
    skills: [
      {
        name: "Java (Core & Advanced)",
        usageContext: "OOP Principles, Collections Framework, Multithreading, Exception Handling & Streams",
        subConcepts: ["OOP Principles", "Collections Framework", "Streams API & Lambdas", "Multithreading & Concurrency", "Memory Management"],
        usedIn: "CampusJobs Backend & LeetCode DSA"
      },
      {
        name: "Spring Boot & Spring MVC",
        usageContext: "REST Controller Architecture, Dependency Injection & IoC, Bean Lifecycle",
        subConcepts: ["REST Controller Architecture", "Dependency Injection & IoC", "Bean Lifecycle", "Spring Validation", "Configuration & Profiles"],
        usedIn: "CampusJobs & Kiran Academy"
      },
      {
        name: "Spring Data JPA & Hibernate",
        usageContext: "Entity Mapping, JPQL Queries, Relationship Modeling (1:N, M:N) & Caching",
        subConcepts: ["Entity Mapping", "JPQL Queries", "Relationship Modeling (1:N, M:N)", "Transaction Boundaries", "Hibernate 1st/2nd Level Cache"],
        usedIn: "CampusJobs & Kiran Academy"
      },
      {
        name: "RESTful API Architecture",
        usageContext: "HTTP Semantics, RFC-7807 Problem Details, Status Codes & DTO Serialization",
        subConcepts: ["HTTP Status Codes", "DTO Pattern & Mappers", "RFC-7807 Error Contracts", "Request Validation", "Idempotency & Pagination"],
        usedIn: "CampusJobs & EduFlow AI"
      }
    ]
  },
  {
    title: "Databases & Persistence",
    chapterNumber: "02",
    description: "Relational schema normalization, B-Tree index optimization, and transaction boundaries.",
    skills: [
      {
        name: "MySQL & Relational Modeling",
        usageContext: "3NF Schema Design, Foreign Key Constraints, Joins & ACID Properties",
        subConcepts: ["3NF Normalization", "Foreign Key Constraints", "Complex JOIN Operations", "ACID Guarantees", "Transaction Isolation Levels"],
        usedIn: "CampusJobs & Academic DBs"
      },
      {
        name: "Database Optimization & Indexing",
        usageContext: "B-Tree Indexes, EXPLAIN Plan Analysis & Query Tuning",
        subConcepts: ["B-Tree Indexes", "EXPLAIN Plan Analysis", "Composite Index Optimization", "N+1 Query Prevention", "Optimistic Locking"],
        usedIn: "CampusJobs & Backend Performance"
      },
      {
        name: "PostgreSQL & MongoDB Basics",
        usageContext: "Relational PostgreSQL Features & NoSQL Document Storage Basics",
        subConcepts: ["PostgreSQL Schema Design", "JSONB Document Storage", "MongoDB Collections", "BSON Queries", "Document Modeling"],
        usedIn: "Academic Projects & Exploration"
      }
    ]
  },
  {
    title: "Algorithms & Problem Solving",
    chapterNumber: "03",
    description: "Time & space complexity analysis, data structure trade-offs, and algorithmic patterns.",
    skills: [
      {
        name: "Data Structures in Java",
        usageContext: "Arrays, LinkedLists, Trees, Graphs, Heaps & HashMaps",
        subConcepts: ["Arrays & Strings", "Linked Lists & Doubly Linked", "Binary Trees & BSTs", "Hash Maps & Hash Sets", "Heaps & Priority Queues"],
        usedIn: "LeetCode & Competitive Practice"
      },
      {
        name: "Algorithmic Paradigms",
        usageContext: "Two Pointers, Sliding Window, DFS/BFS, Dynamic Programming & Backtracking",
        subConcepts: ["Two Pointers & Sliding Window", "DFS / BFS Traversal", "Recursion & Backtracking", "Dynamic Programming Basics", "Greedy Algorithms"],
        usedIn: "LeetCode & Technical Interviews"
      },
      {
        name: "Complexity Analysis",
        usageContext: "Big-O Time & Space Complexity, Auxiliary Space Trade-offs",
        subConcepts: ["Big-O Time Complexity", "Space Complexity Analysis", "Best/Worst/Average Cases", "Memory Overhead Trade-offs", "Amortized Analysis"],
        usedIn: "LeetCode & Code Optimization"
      }
    ]
  },
  {
    title: "Web & Frontend Engineering",
    chapterNumber: "04",
    description: "Component-based web applications, state management with hooks, and responsive layouts.",
    skills: [
      {
        name: "React.js & JavaScript (ES6+)",
        usageContext: "Functional Components, React Hooks, Router, Axios & State Management",
        subConcepts: ["Functional Components", "React Hooks", "React Router", "Axios API Integration", "State Management"],
        usedIn: "CampusJobs & UI Showcase"
      },
      {
        name: "HTML5, CSS3 & Tailwind CSS",
        usageContext: "Responsive UI Architecture, Utility Styling, Flexbox & Grid Systems",
        subConcepts: ["HTML5 Semantics", "CSS3 Flexbox/Grid", "Tailwind CSS Utilities", "Responsive Breakpoints", "Cross-Browser Layouts"],
        usedIn: "CampusJobs & UI Showcase"
      }
    ]
  },
  {
    title: "Tools, DevOps & Core CS",
    chapterNumber: "05",
    description: "Version control, container basics, IDE tooling, and foundational computer science.",
    skills: [
      {
        name: "Git & GitHub",
        usageContext: "Branching, Pull Requests, Code Reviews & Release Hygiene",
        subConcepts: ["Feature Branching", "Merge & Rebase", "Pull Requests", "Commit Discipline", "Conflict Resolution"],
        usedIn: "All Projects & Kiran Academy"
      },
      {
        name: "Developer Tools (Maven, Postman, Docker)",
        usageContext: "Dependency Management, API Testing, Containerization & IDEs",
        subConcepts: ["Maven Build Lifecycle", "Postman Test Suites", "Docker Containers", "IntelliJ IDEA", "VS Code"],
        usedIn: "Build & API Testing"
      },
      {
        name: "Core CS (DBMS, OS, Networks)",
        usageContext: "Database Management, Process/Thread Concurrency, TCP/IP & HTTP",
        subConcepts: ["ACID Properties", "Process vs Thread", "Virtual Memory", "TCP/IP & HTTP", "SDLC & Agile"],
        usedIn: "Academic Curriculum & System Design"
      }
    ]
  }
];

/**
 * VERIFIED REAL PROJECTS — CHAPTER 03 / BUILD
 */
export const projects: ProjectCaseStudy[] = [
  {
    id: "campus-jobs",
    projectNumber: "01",
    title: "CampusJobs — Student Placement Management Platform",
    tagline: "A centralized full-stack placement portal I built to streamline student applications, recruitment drives, and interview tracking.",
    category: "Full-Stack",
    featured: true,
    role: "Full-Stack Developer",
    timeline: "2024 — 2025",
    githubUrl: "https://github.com/Nilay2214",
    repoName: "CampusJobs-Placement-Platform",
    isConceptualVisual: false,
    technologies: ["Java", "Spring Boot", "React.js", "REST APIs", "MySQL", "Spring Data JPA", "Hibernate", "Axios", "Tailwind CSS"],
    problem: "At my college, placement coordinators and students were managing recruitment drives, eligible branches, and applications through scattered spreadsheets and emails. It was error-prone and caused duplicate submissions.",
    approach: "I built a dedicated platform with a layered Spring Boot backend and React frontend. The service layer handles validation and transaction boundaries, while MySQL stores student profiles, job criteria, and application histories in 3NF.",
    engineeringChallenge: "Preventing duplicate application submissions during concurrent registration windows and keeping transactional consistency between application state changes and database records.",
    whyApproach: "I chose a layered Spring Boot architecture with explicit @Transactional boundaries on the service layer. This keeps business validation out of controllers, guarantees rollback if persistence fails, and keeps the database in a consistent state.",
    architectureDescription: "React.js frontend communicates via Axios with Spring Boot REST controllers. Spring Data JPA and Hibernate handle relational persistence with a normalized MySQL database.",
    architectureFlow: [
      "Student or Placement Officer signs in via the React interface",
      "Axios sends authenticated requests to Spring Boot REST endpoints",
      "Service layer validates student eligibility and checks for duplicate submissions",
      "Spring Data JPA executes parameterized queries against normalized MySQL tables",
      "Structured JSON responses return to frontend for immediate UI state updates"
    ],
    keyChallenges: [
      {
        challenge: "Managing role-based access for students and placement administrators without exposing administrative actions to general users.",
        solution: "Configured backend authorization checks and segregated controller endpoints to validate user privileges before processing administrative operations."
      },
      {
        challenge: "Maintaining data consistency across student profiles, company criteria, and application states.",
        solution: "Designed a 3NF normalized MySQL relational schema with foreign key constraints to ensure complete referential integrity."
      }
    ],
    measurableOutcomes: [
      "Centralized placement business logic and application validation within the Spring Boot service layer.",
      "Designed a 3NF normalized MySQL database with foreign key constraints guaranteeing referential integrity.",
      "Delivered responsive React.js user interfaces connected via structured REST API endpoints."
    ],
    keyLearnings: [
      "Learned how to properly structure Spring Boot layered architecture (Controller -> Service -> Repository -> Entity).",
      "Gained hands-on experience designing normalized relational schemas and debugging foreign key constraints in MySQL.",
      "Mastered frontend state synchronization using React Hooks and handling async Axios responses."
    ],
    codeHighlight: {
      language: "java",
      title: "Placement Application Service Layer",
      description: "Service layer managing student job applications with business validation and JPA persistence.",
      code: `@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class PlacementServiceImpl implements PlacementService {

    private final StudentRepository studentRepository;
    private final JobPostingRepository jobPostingRepository;
    private final ApplicationRepository applicationRepository;

    @Override
    @Transactional
    public ApplicationResponseDto applyForJob(Long studentId, Long jobId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found: " + studentId));
        
        JobPosting job = jobPostingRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job posting not found: " + jobId));

        if (applicationRepository.existsByStudentAndJobPosting(student, job)) {
            throw new DuplicateApplicationException("Already applied for this drive");
        }

        Application application = Application.builder()
                .student(student)
                .jobPosting(job)
                .status(ApplicationStatus.PENDING)
                .appliedAt(LocalDateTime.now())
                .build();

        Application saved = applicationRepository.save(application);
        return ApplicationMapper.toDto(saved);
    }
}`
    }
  },
  {
    id: "eduflow-ai",
    projectNumber: "02",
    title: "EduFlow AI — AI-Powered Learning Assistant",
    tagline: "A retrieval-augmented generation (RAG) tool I built to search and ask questions against course notes and technical textbooks.",
    category: "AI & Backend",
    featured: true,
    role: "Backend & AI Developer",
    timeline: "2024 — 2025",
    githubUrl: "https://github.com/Nilay2214",
    repoName: "EduFlow-AI-Assistant",
    isConceptualVisual: false,
    technologies: ["Python", "FastAPI", "Next.js", "FAISS", "OpenAI API", "REST APIs", "Vector Search"],
    problem: "When preparing for exams, finding specific conceptual answers across 200+ page PDFs and lecture slides took too much time with standard keyword Ctrl+F search.",
    approach: "I built a RAG pipeline using FAISS to index document chunk embeddings. An asynchronous FastAPI backend accepts questions, retrieves the closest matching chunks by cosine similarity, and passes them to the LLM for grounded answers.",
    engineeringChallenge: "Chunking large study documents so that retrieved segments have enough context to answer questions accurately without blowing past token limits or grabbing noisy text.",
    whyApproach: "I chose FAISS for local vector similarity search and FastAPI for asynchronous request handling. Pre-computing embeddings allows fast nearest-neighbor lookups with minimal latency during question answering.",
    architectureDescription: "Next.js frontend submits user questions to FastAPI endpoints. FAISS retrieves top-k relevant document chunks by cosine similarity, which are passed to the language model to generate grounded answers.",
    architectureFlow: [
      "User uploads notes or types a question into the Next.js interface",
      "FastAPI backend processes text and extracts semantic embeddings",
      "FAISS performs vector similarity search to find the most relevant context chunks",
      "Context and user query are assembled into a grounded prompt for response generation",
      "The factual answer streams back to the frontend with note excerpt references"
    ],
    keyChallenges: [
      {
        challenge: "Retrieving accurate context from large educational documents without exceeding token limits or returning irrelevant chunks.",
        solution: "Implemented text chunking with overlap and tuned FAISS vector indexing to return precise, high-similarity text segments."
      },
      {
        challenge: "Connecting asynchronous Python backend endpoints with modern React/Next.js frontend.",
        solution: "Constructed structured REST API contracts in FastAPI with automatic OpenAPI/Swagger documentation for type-safe frontend integration."
      }
    ],
    measurableOutcomes: [
      "Implemented semantic vector similarity retrieval over educational notes using FAISS.",
      "Built asynchronous REST endpoints in Python FastAPI with structured request/response schemas.",
      "Connected Next.js frontend with vector search pipeline for interactive study assistance."
    ],
    keyLearnings: [
      "Understood how vector embeddings and cosine similarity retrieval actually work under the hood.",
      "Gained hands-on experience building asynchronous REST services with Python and FastAPI.",
      "Learned how to construct clear context prompts to minimize hallucination in document Q&A."
    ]
  },
  {
    id: "react-component-showcase",
    projectNumber: "03",
    title: "React Component Architecture & UI Showcase",
    tagline: "A modular, accessible UI component system I built with React.js, Tailwind CSS, and custom hooks to eliminate boilerplate across my projects.",
    category: "Frontend & Tools",
    featured: false,
    role: "Frontend Developer",
    timeline: "2024",
    githubUrl: "https://github.com/Nilay2214",
    repoName: "React-Component-Architecture",
    isConceptualVisual: false,
    technologies: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "React Hooks", "Component Design"],
    problem: "I found myself repeatedly rewriting modal dialogs, navigation drawers, and form validation logic across different personal projects, leading to inconsistent UI states.",
    approach: "I built a lightweight, reusable component library with clean TypeScript props, custom hooks for keyboard handling (Escape key, focus traps), and responsive Tailwind styling.",
    engineeringChallenge: "Building accessible interactive UI primitives (modals, dropdowns) with proper keyboard focus trapping without depending on heavy third-party UI libraries.",
    whyApproach: "I used composition-driven React patterns and dedicated custom hooks (useReducedMotion, useClickOutside). This encapsulates behavior cleanly while leaving layout styling customizable.",
    architectureDescription: "Component-driven React architecture prioritizing composition over inheritance, centralized state management with React Hooks, and responsive Tailwind styling.",
    architectureFlow: [
      "Application views import reusable UI primitives from the component system",
      "Custom React hooks handle modal traps, keyboard shortcuts, and responsive breakpoints",
      "Tailwind CSS utility classes ensure consistent design tokens across mobile and desktop"
    ],
    keyChallenges: [
      {
        challenge: "Building accessible interactive modals and dropdowns with keyboard navigation support.",
        solution: "Implemented custom event listeners for Escape key handling, focus traps, and backdrop clicks."
      }
    ],
    measurableOutcomes: [
      "Separated UI concerns into modular, reusable React component primitives.",
      "Implemented custom React hooks for modal focus management and keyboard listeners.",
      "Ensured consistent styling across breakpoints using Tailwind CSS utility tokens."
    ],
    keyLearnings: [
      "Mastered React component lifecycle, custom hooks, and composition patterns.",
      "Learned the importance of accessibility fundamentals like focus trapping and ARIA attributes."
    ]
  }
];

/**
 * CODING PROFILES & VERIFIED HIGHLIGHTS — CHAPTER 05 / GRIND
 */
export const codingProfiles: CodingProfileStats[] = [
  {
    platform: "LeetCode",
    handle: "nilaybhamare",
    profileUrl: "https://leetcode.com/u/nilaybhamare/",
    verifiedDetails: "Active practice in Java across Core DSA patterns, arrays, trees, dynamic programming, and binary search.",
    keyTopics: [
      "Arrays & Hashing",
      "Two Pointers & Sliding Window",
      "Binary Trees & BST",
      "Dynamic Programming",
      "Graphs & BFS/DFS",
      "LinkedLists & Stacks"
    ]
  },
  {
    platform: "GitHub",
    handle: "Nilay2214",
    profileUrl: "https://github.com/Nilay2214",
    verifiedDetails: "Full-Stack repositories in Java, Spring Boot, React.js, and Python with Git commit history.",
    keyTopics: [
      "Java & Spring Boot",
      "React.js & Full-Stack",
      "MySQL Database Design",
      "Data Structures & Algorithms"
    ]
  }
];

/**
 * WORK & INTERNSHIP EXPERIENCE — CHAPTER 06 / JOURNEY
 */
export const experiences: WorkExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full-Stack Developer Intern",
    company: "Kiran Academy",
    location: "Pune, Maharashtra, India",
    type: "Internship",
    period: "6 Months",
    verified: true,
    description: [
      "Built backend services and RESTful APIs using Spring Boot, connecting frontend components with database-driven workflows.",
      "Implemented data persistence and relational CRUD operations using Spring Data JPA, Hibernate, and MySQL.",
      "Engineered reusable React.js components and integrated REST API contracts for responsive web interfaces.",
      "Collaborated with the engineering team using Git and GitHub for version control and code reviews."
    ],
    technologies: ["Java", "Spring Boot", "React.js", "MySQL", "Spring Data JPA", "Hibernate", "REST APIs", "Git", "GitHub"]
  }
];

/**
 * EDUCATION — CHAPTER 06 / JOURNEY
 */
export const education: EducationItem[] = [
  {
    id: "edu-1",
    degree: "Bachelor of Engineering (B.E.) in Information Technology",
    institution: "Zeal College of Engineering and Research, Pune",
    university: "Savitribai Phule Pune University (SPPU)",
    location: "Pune, Maharashtra, India",
    period: "2023 — 2027 (Final Year &bull; 2027 Pass-Out)",
    highlights: [
      "Final-Year Information Technology Engineering Student (2027 Pass-Out Batch).",
      "Specialized in Java Backend Development, Relational Databases, and Full-Stack Engineering.",
      "Hands-on project work in placement portal systems and AI-powered learning tools."
    ],
    relevantCoursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/C++)",
      "Database Management Systems (DBMS)",
      "Operating Systems & System Programming",
      "Computer Networks & Protocols",
      "Software Engineering & SDLC",
      "Web Technologies & Distributed Systems",
      "Cloud Computing Fundamentals"
    ]
  }
];

/**
 * CERTIFICATIONS — VERIFIED
 */
export const certifications: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Full-Stack Web Development Certification",
    issuer: "Kiran Academy",
    skills: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs", "Hibernate"]
  },
  {
    id: "cert-2",
    title: "Software Engineer / Java Certification",
    issuer: "HackerRank",
    skills: ["Java Core", "Problem Solving", "Object-Oriented Programming"]
  },
  {
    id: "cert-3",
    title: "Microsoft Azure Fundamentals Training",
    issuer: "Microsoft Training",
    skills: ["Cloud Concepts", "Azure Services", "Security & Governance"]
  },
  {
    id: "cert-4",
    title: "Power BI Training Program",
    issuer: "Rubicon Skill Development Pvt. Ltd.",
    skills: ["Data Visualization", "Business Intelligence", "Analytics"]
  }
];

/**
 * CODING & ACADEMIC HIGHLIGHTS
 */
export const achievements: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Algorithmic Problem Solving & Data Structures in Java",
    issuer: "Competitive Programming & Problem Solving",
    description: "Maintained active problem-solving discipline in Java, mastering core patterns in arrays, dynamic programming, binary trees, and graph traversals.",
    highlightBadge: "DSA in Java"
  },
  {
    id: "ach-2",
    title: "6-Month Full-Stack Engineering Internship at Kiran Academy",
    issuer: "Kiran Academy",
    description: "Delivered production-style features in Java, Spring Boot, React.js, and MySQL with team-based Git version control.",
    highlightBadge: "Full-Stack Internship"
  }
];
