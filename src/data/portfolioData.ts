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
    "Final-year Information Technology engineering student focused on Java, Spring Boot, React, SQL, DSA, and building full-stack applications.",
    "My engineering focus centers on Java and Spring Boot for building RESTful backend services, relational database design with MySQL, and component-based frontend engineering with React.js and TypeScript.",
    "Through a 6-month Full-Stack Developer internship at Kiran Academy, I delivered end-to-end web features, database persistence with Spring Data JPA and Hibernate, and structured API integrations while maintaining consistent problem-solving practice in Java across core data structures and algorithms."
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
    description: "Core language runtime, Object-Oriented design, collections, and algorithmic problem solving.",
    skills: [
      {
        name: "Java (Core & OOP)",
        usageContext: "OOP, Collections Framework, Exception Handling, Streams API & Multithreading",
        subConcepts: ["OOP Principles", "Collections Framework", "Exception Handling", "Streams API", "Multithreading", "JDBC"],
        usedIn: "CampusJobs & Kiran Academy"
      },
      {
        name: "Data Structures & Algorithms",
        usageContext: "Arrays, Strings, Trees, Dynamic Programming, Graphs & Searching",
        subConcepts: ["Arrays & Strings", "Binary Trees & BST", "Dynamic Programming", "Graphs (BFS/DFS)", "Two Pointers", "Sorting & Searching"],
        usedIn: "LeetCode & Problem Solving Practice"
      },
      {
        name: "Object-Oriented Design",
        usageContext: "Encapsulation, Inheritance, Polymorphism, Abstraction & Clean Code",
        subConcepts: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction", "SOLID Principles", "Design Patterns"],
        usedIn: "CampusJobs (Layered Architecture)"
      },
    ]
  },
  {
    title: "Backend & REST Services",
    chapterNumber: "02",
    description: "Enterprise backend frameworks, stateless REST APIs, and database persistence.",
    skills: [
      {
        name: "Spring Boot & Spring MVC",
        usageContext: "REST Controllers, Dependency Injection, Service Architecture & Request Mapping",
        subConcepts: ["REST Controllers", "Dependency Injection", "Spring MVC", "Application Properties", "Bean Lifecycle", "Actuator"],
        usedIn: "CampusJobs & Kiran Academy"
      },
      {
        name: "Spring Data JPA & Hibernate",
        usageContext: "ORM Entity Mapping, Repositories, JPQL Queries & Transaction Management",
        subConcepts: ["Entities & Mappings", "Repositories", "JPQL Queries", "EntityGraph", "Pagination & Sorting", "Transactions"],
        usedIn: "CampusJobs & Kiran Academy"
      },
      {
        name: "RESTful API Development",
        usageContext: "HTTP Verbs, Structured JSON Contracts, Request Validation & DTO Mapping",
        subConcepts: ["HTTP Verbs", "Request Validation", "DTO Mapping", "CRUD Endpoints", "API Testing with Postman"],
        usedIn: "CampusJobs & EduFlow AI"
      },
      {
        name: "Spring Security & JWT",
        usageContext: "Stateless Token Authentication, Role-Based Access Control (RBAC)",
        subConcepts: ["Stateless Filters", "JWT Token Signing", "Role-Based Access (RBAC)", "PasswordEncoder", "Security Configuration"],
        usedIn: "Backend Security Architecture"
      }
    ]
  },
  {
    title: "Databases & Storage",
    chapterNumber: "03",
    description: "Relational database schema design, normalization, indexing, and CRUD queries.",
    skills: [
      {
        name: "MySQL & Relational Databases",
        usageContext: "Normalized Schemas, Foreign Keys, Inner/Outer Joins & CRUD Queries",
        subConcepts: ["Relational Schemas", "Foreign Keys", "Joins & Aggregations", "Transactions & ACID", "B-Tree Indexes", "Normalization"],
        usedIn: "CampusJobs & Kiran Academy"
      },
      {
        name: "PostgreSQL & MongoDB",
        usageContext: "Relational persistence and Document-based NoSQL storage",
        subConcepts: ["Relational Integrity", "Document Model", "BSON Collections", "CRUD Operations"],
        usedIn: "Database Explorations"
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
    tagline: "Full-stack placement portal streamlining student applications, company recruitment drives, and administrative workflows.",
    category: "Full-Stack",
    featured: true,
    role: "Full-Stack Developer",
    timeline: "2024 — 2025",
    githubUrl: "https://github.com/Nilay2214",
    repoName: "CampusJobs-Placement-Platform",
    isConceptualVisual: false,
    technologies: ["Java", "Spring Boot", "React.js", "REST APIs", "MySQL", "Spring Data JPA", "Hibernate", "Axios", "Tailwind CSS"],
    problem: "College placement cells and students struggle with fragmented email chains, manual resume verification, and disorganized company application tracking.",
    approach: "Engineered a centralized placement platform with a layered Spring Boot backend providing RESTful endpoints for student profiles, job postings, and application statuses, coupled with a responsive React.js frontend.",
    engineeringChallenge: "Preventing duplicate application submissions and maintaining transactional consistency across student applications and job posting status updates.",
    whyApproach: "DECISION: Layered Spring Boot architecture with isolated service layer transactions. TRADE-OFF: Additional DTO boilerplate for strict isolation. WHY: Guarantees ACID transactional boundaries with @Transactional and isolates business validation from controllers. RESULT: Reliable student application pipeline with 3NF relational data integrity.",
    architectureDescription: "React.js frontend communicates via Axios with Spring Boot REST controllers. Spring Data JPA and Hibernate handle relational persistence with a normalized MySQL database.",
    architectureFlow: [
      "Student or Placement Officer interacts with React.js frontend interface",
      "Axios issues HTTP requests to Spring Boot REST API endpoints",
      "Service layer validates student eligibility and application business rules",
      "Spring Data JPA executes queries against normalized MySQL tables",
      "Structured JSON responses return to frontend for real-time state updates"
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
      "Deepened practical understanding of Spring Boot layered architecture (Controller -> Service -> Repository -> Entity).",
      "Learned how to design normalized relational schemas with foreign key relationships in MySQL.",
      "Mastered frontend state synchronization using React Hooks and Axios API calls."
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
    tagline: "Retrieval-Augmented Generation (RAG) system for contextual question answering and semantic search over educational materials.",
    category: "AI & Backend",
    featured: true,
    role: "Backend & AI Developer",
    timeline: "2024 — 2025",
    githubUrl: "https://github.com/Nilay2214",
    repoName: "EduFlow-AI-Assistant",
    isConceptualVisual: false,
    technologies: ["Python", "FastAPI", "Next.js", "FAISS", "OpenAI API", "REST APIs", "Vector Search"],
    problem: "Students frequently waste substantial time manually searching through lengthy course documents, textbooks, and syllabus notes to find specific conceptual explanations.",
    approach: "Architected a RAG pipeline utilizing FAISS vector search to index document embeddings, combined with a FastAPI backend and Next.js frontend for accurate, contextual question answering over course notes.",
    engineeringChallenge: "Retrieving relevant contextual study segments from large course documents without exceeding token limits or returning irrelevant passages.",
    whyApproach: "DECISION: FAISS vector indexing over text embeddings with an asynchronous FastAPI backend. TRADE-OFF: Pre-computing embeddings prior to search queries. WHY: Enables sub-linear nearest-neighbor search across document embeddings. RESULT: Accurate, context-grounded answers referencing specific course note excerpts.",
    architectureDescription: "Next.js frontend submits user questions to FastAPI endpoints. FAISS retrieves top-k relevant document chunks by cosine similarity, which are passed to the language model to generate grounded answers.",
    architectureFlow: [
      "User submits a query or uploads course notes via the Next.js interface",
      "FastAPI backend processes text and extracts semantic embeddings",
      "FAISS performs vector similarity search to find most relevant context chunks",
      "Context and query are assembled into a structured prompt for response generation",
      "Synthesized, fact-grounded answer streams back to the student interface"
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
      "Understood vector embeddings, cosine similarity metrics, and RAG architecture principles.",
      "Gained hands-on experience building asynchronous REST services with Python FastAPI.",
      "Learned effective prompt engineering techniques for educational question answering."
    ]
  },
  {
    id: "react-component-showcase",
    projectNumber: "03",
    title: "React Component Architecture & UI Showcase",
    tagline: "Modular frontend design system and reusable component architecture built with React.js, Tailwind CSS, and custom hooks.",
    category: "Frontend & Tools",
    featured: false,
    role: "Frontend Developer",
    timeline: "2024",
    githubUrl: "https://github.com/Nilay2214",
    repoName: "React-Component-Architecture",
    isConceptualVisual: false,
    technologies: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "React Hooks", "Component Design"],
    problem: "Large web projects often suffer from duplicated UI code, inconsistent styling, and scattered state logic across components.",
    approach: "Designed a clean, modular component library featuring reusable UI elements (Modals, Navigation, Forms, Accordions) with clean props interfaces and custom hooks.",
    engineeringChallenge: "Building accessible interactive UI primitives (modals, dropdowns) with keyboard navigation and reusable state logic without duplicating code.",
    whyApproach: "DECISION: Composition-driven component primitives with custom React hooks. TRADE-OFF: Higher initial design and prop interface planning. WHY: Maximizes component reusability and encapsulates focus management. RESULT: Standardized, responsive UI system with built-in accessibility handlers.",
    architectureDescription: "Component-driven React architecture prioritizing composition over inheritance, centralized state management with React Hooks, and responsive Tailwind styling.",
    architectureFlow: [
      "Application views consume reusable UI primitives from the component library",
      "Custom React hooks encapsulate complex state behaviors (modals, scroll spy, forms)",
      "Tailwind CSS ensures consistent design token usage across all breakpoints"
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
      "Deepened proficiency with responsive Tailwind CSS layout techniques."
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
