import {
  PersonalInfo,
  RecruiterSnapshot,
  ProjectCaseStudy,
  SkillCategory,
  WorkExperienceItem,
  EducationItem,
  CodingProfileStats,
  CertificationItem,
} from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  name: "Nilay Bhamare",
  preferredName: "Nilay",
  role: "Java Backend Developer & Full-Stack Engineer",
  headlinePrimary: "JAVA BACKEND DEVELOPER",
  headlineSecondary: "& FULL-STACK ENGINEER",
  supportingCopy:
    "I build backend systems, REST APIs and full-stack applications using Java, Spring Boot, MySQL and React.",
  bio: [
    "I'm a final-year Information Technology engineering student at Zeal College of Engineering and Research, Pune (2023–2027), specializing in Java backend development and relational database design.",
    "My engineering focus centers on building structured Spring Boot REST APIs, enforcing stateless JWT and role-based access control, modeling normalized MySQL schemas with Spring Data JPA and Hibernate, and connecting them to clean React interfaces.",
    "Alongside project development and 6 months of intensive Full-Stack Java training at Kiran Academy, I practice Data Structures and Algorithms in Java on LeetCode."
  ],
  principles: [
    "Layered architecture separating Controller, Service, Repository, and DTO boundaries.",
    "Normalized relational schemas with explicit constraints and transactional integrity.",
    "Fail-fast validation, consistent error contracts, and readable, testable Java code."
  ],
  location: "Pune, Maharashtra, India",
  email: "nilaybhamareclg@gmail.com",
  phone: "+91-8275273472",
  availability: "Available for 2027 Software Developer Roles & Internships",
  graduationYear: "2027",
  degreeSummary: "B.E. in Information Technology (2023–2027)",
  social: {
    github: "https://github.com/Nilay2214",
    linkedin: "https://www.linkedin.com/in/nilay-bhamare",
    leetcode: "https://leetcode.com/u/nilaybhamare/",
    email: "mailto:nilaybhamareclg@gmail.com",
    phone: "+918275273472",
    resumeUrl: "/resume.pdf",
  },
  images: {
    hero: "/images/nilay_hero_cutout.webp",
  },
  resumeDownloadName: "Nilay_Bhamare_Resume_2027.pdf",
  currentlyBuilding: "Java Backend Services, Spring Boot APIs & Full-Stack Web Applications",
  currentlyLearning: "Spring Security Internals, System Design Fundamentals & Docker",
  currentFocus: "Core Java, Spring Boot, MySQL & Data Structures and Algorithms",
  careerTarget: "Java Backend / Full-Stack Software Developer · 2027 Batch",
};

export const recruiterSnapshot: RecruiterSnapshot = {
  targetRoles: [
    "Java Backend Developer",
    "Software Developer",
    "Full-Stack Engineer",
    "Associate Software Engineer"
  ],
  graduationYear: "2027",
  availabilityDate: "Immediate / 2027 Batch",
  degreeSummary: "B.E. in Information Technology (2023–2027)",
  collegeName: "Zeal College of Engineering and Research, Pune",
  universityName: "Savitribai Phule Pune University (SPPU)",
  coreStrengths: [
    "Core & Advanced Java with Object-Oriented Programming and Collections",
    "REST API engineering with Spring Boot, Spring Security, JPA, and Hibernate",
    "Relational schema design and SQL querying in MySQL and JDBC",
    "Full-stack web interfaces using React, TypeScript, and Tailwind CSS",
    "Consistent DSA practice in Java alongside CS fundamentals (DBMS, OS, CN)"
  ],
  primaryLanguages: ["Java 17", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  primaryFrameworks: ["Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "Hibernate", "React", "Tailwind CSS"],
  primaryDatabases: ["MySQL", "JDBC"],
  quickNote: "2027 IT engineering undergraduate focused on Java backend development, Spring Boot REST APIs, MySQL, and full-stack React applications."
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Java & Backend",
    chapterNumber: "01",
    description: "Server-side architecture, object-oriented design, persistence, and API security.",
    skills: [
      { name: "Core Java", context: "Collections, Generics, Streams, Exception Handling" },
      { name: "Advanced Java", context: "Multithreading basics, JDBC connectivity, I/O" },
      { name: "OOP", context: "Encapsulation, Inheritance, Polymorphism, SOLID" },
      { name: "Spring Boot", context: "Auto-configuration, layered services, profiles" },
      { name: "Spring MVC", context: "DispatcherServlet, Controllers, RequestMapping" },
      { name: "Spring Security", context: "JWT filters, RBAC, @PreAuthorize guards" },
      { name: "Spring Data JPA", context: "Repositories, derived queries, pagination" },
      { name: "Hibernate", context: "Entity lifecycle, 1:N / M:N mappings, fetching" },
      { name: "JDBC", context: "PreparedStatement, Connection pooling, DAO pattern" },
      { name: "REST APIs", context: "HTTP semantics, DTOs, validation, status codes" }
    ]
  },
  {
    title: "Frontend",
    chapterNumber: "02",
    description: "Component-driven interfaces, type-safe state management, and responsive layouts.",
    skills: [
      { name: "React", context: "Functional components, Hooks, routing, API state" },
      { name: "JavaScript", context: "ES6+, async/await, Fetch/Axios, DOM APIs" },
      { name: "TypeScript", context: "Interfaces, type-safe props, strict compilation" },
      { name: "HTML", context: "Semantic markup, forms, accessible landmarks" },
      { name: "CSS", context: "Flexbox, Grid, responsive media queries" },
      { name: "Tailwind CSS", context: "Utility-first design tokens, responsive UI" }
    ]
  },
  {
    title: "Database",
    chapterNumber: "03",
    description: "Schema normalization, relational integrity, and query performance.",
    skills: [
      { name: "MySQL", context: "InnoDB tables, foreign keys, indexing, constraints" },
      { name: "SQL", context: "Joins, aggregations, subqueries, transactions" },
      { name: "Relational Database Design", context: "ER modeling, 3NF normalization, referential integrity" }
    ]
  },
  {
    title: "Tools",
    chapterNumber: "04",
    description: "Version control, build automation, API verification, and runtime environments.",
    skills: [
      { name: "Git", context: "Branching, merging, rebasing, commit discipline" },
      { name: "GitHub", context: "Repositories, pull requests, issue tracking" },
      { name: "Maven", context: "Dependency management, build lifecycle, surefire tests" },
      { name: "Postman", context: "REST endpoint testing, JWT auth headers, payloads" },
      { name: "Docker", context: "Containerized backend & MySQL Compose setups" },
      { name: "Linux", context: "CLI navigation, permissions, process & env management" }
    ]
  }
];

export const projects: ProjectCaseStudy[] = [
  {
    id: "campus-jobs",
    projectNumber: "01",
    title: "CampusJobs",
    subtitle: "Full-Stack Placement and Recruitment Platform",
    tagline:
      "Role-based college placement platform connecting students, recruiters, and administrators with stateless JWT security, PDF resume validation, and automated backend testing.",
    category: "Full-Stack",
    featured: true,
    role: "Full-Stack & Java Backend Developer",
    timeline: "2024 – 2025",
    githubUrl: "https://github.com/Nilay2214/campus-job",
    liveUrl: "https://campus-job-amber.vercel.app",
    repoName: "Nilay2214/campus-job",
    previewImages: [
      {
        src: "/images/campusjobs-home.png",
        alt: "CampusJobs live landing page and structured placement workflow",
        label: "Landing & Workflow"
      },
      {
        src: "/images/campusjobs-auth.png",
        alt: "CampusJobs role-based authentication portal with Google, Email, and Mobile OTP sign-in",
        label: "Auth Portal"
      }
    ],
    technologies: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "React",
      "MySQL",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "JWT"
    ],
    problem:
      "College placement drives often rely on disconnected spreadsheets and manual emails, creating duplicate student applications, unverified resume uploads, and zero visibility across student, recruiter, and admin workflows.",
    approach:
      "Engineered a three-portal SaaS application backed by Spring Boot 3.2.5 and MySQL 8.0, enforcing stateless HMAC-SHA JWT authentication with tokenVersion revocation, @PreAuthorize role-based access control, and server-side validation.",
    myContribution:
      "Designed and implemented the Spring Boot layered backend (Controller, Service, Repository, DTO), MySQL relational schema, JWT + Firebase authentication flows, validated PDF resume handling, and React role-guarded portals.",
    architectureDescription:
      "React 18 client with role-guarded routes communicates over REST APIs with a Spring Boot 3.2.5 backend secured by stateless JWT filters, rate limiting, and Spring Data JPA persistence on MySQL 8.0.",
    architectureFlow: [
      "User authenticates via email/password, Firebase Google Sign-In, or OTP to receive a versioned JWT.",
      "Spring Security filter validates JWT signature, tokenVersion, and @PreAuthorize role permissions.",
      "Service layer enforces transactional boundaries, duplicate-application checks, and deadline rules.",
      "Spring Data JPA & Hibernate persist normalized records to MySQL 8.0 with relational constraints.",
      "PDF resumes undergo %PDF- magic-byte verification (<= 5 MB) and UUID-scoped storage."
    ],
    workflows: [
      {
        actor: "Student Portal",
        capabilities: [
          "Live application dashboard tracking Available, Applied, Shortlisted, and Selected roles",
          "Searchable job discovery with keyword, location, salary, work mode, and skill filters",
          "Validated PDF resume upload (<= 5 MB, %PDF- magic-byte check) and authorized viewing",
          "One-click application with duplicate prevention and pending application withdrawal"
        ]
      },
      {
        actor: "Recruiter Portal",
        capabilities: [
          "Company profile management and recruiter-scoped job CRUD (ACTIVE, CLOSED, DRAFT)",
          "Deletion protection (409 Conflict) on jobs holding active candidate applications",
          "Applicant pipeline filtering with Shortlisted, Selected, and Rejected transitions",
          "Candidate detail inspection with authorized PDF resume download"
        ]
      },
      {
        actor: "Admin Portal",
        capabilities: [
          "Platform-wide KPI oversight and interactive placement analytics",
          "User activation/deactivation controls with admin lockout protection",
          "Employer oversight, CSV summary reports, and searchable audit logs"
        ]
      }
    ],
    keyChallenges: [
      {
        challenge: "Revoking compromised or logged-out sessions in a stateless JWT architecture.",
        solution: "Added a persisted tokenVersion check on every authenticated request alongside account enabled status and unified 401/403 handling."
      },
      {
        challenge: "Preventing malformed or disguised file uploads on student resume endpoints.",
        solution: "Enforced <= 5 MB size limits, %PDF- magic-byte verification, and UUID-based storage paths decoupled from user-supplied filenames."
      }
    ],
    keyLearnings: [
      "Structuring Spring Security filter chains with @PreAuthorize RBAC and fail-fast production EnvConfigValidator checks.",
      "Writing comprehensive unit and MockMvc controller tests across authentication, quota, and transactional flows.",
      "Designing clean React route guards (RequireAuth, RequireRole) synchronized with backend token expiry."
    ]
  },
  {
    id: "online-exam-system",
    projectNumber: "02",
    title: "Online Examination System",
    subtitle: "Core Java, JDBC & MySQL Digital Examination App",
    tagline:
      "Console-driven Core Java application built with JDBC and the DAO pattern to digitize exam administration, question management, and automated student evaluation.",
    category: "Core Java",
    featured: true,
    role: "Java Backend Developer",
    timeline: "2024",
    githubUrl: "https://github.com/Nilay2214/OnlineExamSystem",
    repoName: "Nilay2214/OnlineExamSystem",
    technologies: [
      "Core Java",
      "JDBC",
      "MySQL",
      "DAO Pattern",
      "OOP"
    ],
    problem:
      "Conducting paper-based tests and manually grading student responses is time-consuming and prone to calculation errors.",
    approach:
      "Built a modular Core Java application using JDBC and a dedicated Data Access Object (DAO) layer (`UserDAO`, `UserDAOImpl`, `DBUtil`) to separate database persistence from application flow.",
    myContribution:
      "Implemented the Core Java domain models, JDBC connection utility (`DBUtil`), DAO interfaces and MySQL implementations (`UserDAOImpl`), and role-based Admin/Student workflows.",
    architectureDescription:
      "MainApp coordinates console workflows through DAO interfaces (`UserDAO`) implemented with JDBC `PreparedStatement` queries against a MySQL database via `DBUtil`.",
    architectureFlow: [
      "MainApp initializes user session and routes to Admin or Student workflow",
      "DAO layer (`UserDAOImpl`) encapsulates SQL operations using JDBC PreparedStatements",
      "DBUtil manages MySQL connection lifecycle and credential configuration",
      "Student exam submissions are evaluated automatically and persisted to MySQL"
    ],
    workflows: [
      {
        actor: "Admin Workflow",
        capabilities: [
          "Create and manage examinations in the MySQL database",
          "Add, update, and organize exam questions",
          "Manage registered user accounts via the DAO persistence layer"
        ]
      },
      {
        actor: "Student Workflow",
        capabilities: [
          "Register and authenticate into the examination system",
          "Attempt digital exams through a structured Core Java interface",
          "Receive automated score evaluation and view exam results"
        ]
      }
    ],
    keyChallenges: [
      {
        challenge: "Avoiding tight coupling between console UI logic and raw SQL statements.",
        solution: "Isolated all JDBC queries inside `UserDAOImpl` behind the `UserDAO` interface with centralized connection handling in `DBUtil`."
      }
    ],
    keyLearnings: [
      "Applying the DAO design pattern in Core Java without relying on ORM frameworks.",
      "Managing JDBC connections, ResultSets, and PreparedStatements safely against MySQL."
    ]
  }
];

export const codingProfiles: CodingProfileStats[] = [
  {
    platform: "LeetCode",
    handle: "nilaybhamare",
    profileUrl: "https://leetcode.com/u/nilaybhamare/",
    verifiedDetails: "Regular Data Structures & Algorithms practice in Java.",
    keyTopics: [
      "Arrays & Hashing",
      "Two Pointers & Sliding Window",
      "Binary Trees & BST",
      "Dynamic Programming",
      "Graphs (BFS / DFS)"
    ]
  },
  {
    platform: "GitHub",
    handle: "Nilay2214",
    profileUrl: "https://github.com/Nilay2214",
    verifiedDetails: "Public repositories in Java, Spring Boot, JDBC, React, and MySQL.",
    keyTopics: [
      "Spring Boot & Security",
      "Core Java & JDBC",
      "MySQL Schema Design",
      "React & TypeScript"
    ]
  }
];

export const experiences: WorkExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full-Stack Java Development Trainee",
    company: "Kiran Academy",
    location: "Pune, Maharashtra, India",
    type: "Training & Project Program",
    period: "6 Months (2024)",
    description: [
      "Completed a 6-month intensive Full-Stack Java Development program covering Core Java, Spring Boot, Hibernate, MySQL, and React.",
      "Built RESTful APIs and relational CRUD workflows using Spring Boot, Spring Data JPA, and MySQL.",
      "Integrated React frontend components with backend REST endpoints and practiced Git/GitHub version control."
    ],
    technologies: ["Java", "Spring Boot", "Hibernate", "Spring Data JPA", "MySQL", "React", "REST APIs", "Git"]
  }
];

export const education: EducationItem[] = [
  {
    id: "edu-1",
    degree: "B.E. in Information Technology",
    institution: "Zeal College of Engineering and Research, Pune",
    university: "Savitribai Phule Pune University (SPPU)",
    location: "Pune, Maharashtra, India",
    period: "2023 – 2027",
    highlights: [
      "Information Technology undergraduate (2027 Pass-Out Batch).",
      "Focused on Java backend engineering, relational databases, and full-stack web development."
    ],
    relevantCoursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering"
    ]
  }
];

export const certifications: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Full-Stack Web Development Certification",
    issuer: "Kiran Academy",
    skills: ["Java", "Spring Boot", "React", "MySQL", "Hibernate"]
  },
  {
    id: "cert-2",
    title: "Software Engineer / Java Certification",
    issuer: "HackerRank",
    skills: ["Core Java", "Problem Solving", "OOP"]
  },
  {
    id: "cert-3",
    title: "Microsoft Azure Fundamentals Training",
    issuer: "Microsoft Training",
    skills: ["Cloud Concepts", "Azure Services"]
  },
  {
    id: "cert-4",
    title: "Power BI Training Program",
    issuer: "Rubicon Skill Development Pvt. Ltd.",
    skills: ["Data Visualization", "Analytics"]
  }
];
