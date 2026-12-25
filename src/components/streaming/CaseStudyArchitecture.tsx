import React, { useState } from 'react';
import { ArrowRight, Code2, Cpu, Database, Lock, Server } from 'lucide-react';

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  details: string;
  highlights: string[];
}

interface DemoTab {
  id: string;
  label: string;
  summary: string;
  code: string;
}

const CAMPUSJOBS_NODES: ArchNode[] = [
  {
    id: 'frontend',
    label: 'React + Vite',
    sublabel: 'Tailwind · Router · Axios',
    details:
      'Role-guarded SPA client (`RequireAuth`, `RequireRole`) for Student, Recruiter, and Admin portals using Axios interceptors for bearer JWT headers and unified 401/403 handling.',
    highlights: [
      'Student: Job discovery, profile & PDF resume upload, application tracking',
      'Recruiter: Job posting CRUD, applicant review & status updates',
      'Admin: Platform KPI oversight, user activation, audit logs & CSV summary',
    ],
  },
  {
    id: 'api',
    label: 'REST API',
    sublabel: '/api/** JSON + Multipart',
    details:
      'Versioned REST endpoints grouped by domain (`/api/auth`, `/api/jobs`, `/api/applications`, `/api/resumes`, `/api/admin`) with Bean Validation (`@Valid`) and structured error responses.',
    highlights: [
      'Multipart upload for student PDF resumes (<= 5 MB, %PDF- magic-byte check)',
      'Duplicate application prevention & job-status transition guards',
      'MockMvc controller tests covering auth, quotas, and validation paths',
    ],
  },
  {
    id: 'springboot',
    label: 'Spring Boot',
    sublabel: 'Java 17 · Service Layer',
    details:
      'Layered Controller → Service → Repository → DTO architecture with `EnvConfigValidator` startup checks and `@Transactional` business boundaries.',
    highlights: [
      'Strict DTO mapping decouples persistence entities from API responses',
      'Fail-fast startup validation prevents misconfigured production secrets',
    ],
  },
  {
    id: 'security',
    label: 'Spring Security',
    sublabel: 'JWT + tokenVersion RBAC',
    details:
      'Stateless HMAC-SHA JWT filter chain paired with `@PreAuthorize` role checks (`STUDENT`, `RECRUITER`, `ADMIN`) and database-backed `tokenVersion` revocation.',
    highlights: [
      'Every authenticated request verifies JWT `tokenVersion` against persisted user state',
      'Allows immediate session invalidation on logout or account deactivation',
    ],
  },
  {
    id: 'jpa',
    label: 'JPA / Hibernate',
    sublabel: 'ORM & Transactions',
    details:
      'Spring Data JPA repositories managing entity lifecycles, foreign-key associations, and transactional consistency across multi-step operations.',
    highlights: [
      'Entities: `User`, `StudentProfile`, `RecruiterProfile`, `Job`, `Application`',
      'Indexed foreign keys for job-application lookups and audit queries',
    ],
  },
  {
    id: 'mysql',
    label: 'MySQL 8.0',
    sublabel: 'Normalized Relational DB',
    details:
      'Normalized relational schema enforcing referential integrity, unique constraints (preventing duplicate email or duplicate job applications), and UUID-decoupled resume file paths.',
    highlights: [
      'Composite uniqueness on `(student_id, job_id)` prevents duplicate submissions',
      'Role-specific profile tables normalized off core `users` table',
    ],
  },
];

const ONLINE_EXAM_NODES: ArchNode[] = [
  {
    id: 'console',
    label: 'MainApp',
    sublabel: 'Core Java Console UI',
    details:
      'Menu-driven Core Java entry point (`MainApp`) handling user registration, login, and role-based routing between Admin and Student exam sessions.',
    highlights: [
      'Separates console I/O flow from SQL persistence logic',
      'Handles Admin and Student workflows cleanly',
    ],
  },
  {
    id: 'workflows',
    label: 'Exam Workflows',
    sublabel: 'Admin & Student Logic',
    details:
      'Coordinates exam creation, MCQ question management, timed/structured exam attempts, and automated score calculation.',
    highlights: [
      'Admin: Create exams, add/update MCQ questions, manage user accounts',
      'Student: Register, log in, attempt MCQs, view automated score results',
    ],
  },
  {
    id: 'dao',
    label: 'DAO + JDBC',
    sublabel: 'UserDAO · PreparedStatement',
    details:
      'Interface-driven Data Access Object layer (`UserDAO`, `UserDAOImpl`) encapsulating parameterized JDBC `PreparedStatement` queries and `ResultSet` mapping.',
    highlights: [
      'Parameterized queries protect against SQL injection',
      'Clean abstraction between Java domain models and relational tables',
    ],
  },
  {
    id: 'mysql',
    label: 'DBUtil & MySQL',
    sublabel: 'JDBC Connection & Tables',
    details:
      'Centralized `DBUtil` connection manager connecting Core Java DAO classes to MySQL tables for users, exams, questions, and student results.',
    highlights: [
      'Single place for JDBC URL/driver lifecycle management',
      'Persists exam questions and calculated student scores',
    ],
  },
];

const CAMPUSJOBS_DEMOS: DemoTab[] = [
  {
    id: 'auth',
    label: 'JWT + tokenVersion Auth',
    summary: 'Synthetic stateless authentication & revocation verification flow (no real secrets shown).',
    code: `// 1. Client sends bearer token on protected route
GET /api/applications/me
Authorization: Bearer <synthetic_jwt_token>

// 2. JwtAuthenticationFilter verifies signature + persisted tokenVersion
if (claims.tokenVersion != user.getTokenVersion() || !user.isEnabled()) {
  throw new UnauthorizedException("Session revoked or account disabled");
}

// 3. @PreAuthorize("hasRole('STUDENT')") grants access`,
  },
  {
    id: 'api',
    label: 'Application API Sample',
    summary: 'Synthetic student job application request/response demonstrating validation & status tracking.',
    code: `// POST /api/jobs/104/apply
{
  "coverNote": "Interested in Java Backend Intern role (Spring Boot / MySQL)",
  "resumeId": "f47ac10b-58cc-4372-a567-0e02b2c3d479"
}

// HTTP 201 Created
{
  "applicationId": 512,
  "jobId": 104,
  "status": "APPLIED",
  "submittedAt": "2026-10-12T09:30:00Z"
}`,
  },
  {
    id: 'schema',
    label: 'Database Relations',
    summary: 'Normalized MySQL entity relationships enforcing role separation and duplicate prevention.',
    code: `users (id, email UNIQUE, password_hash, role, enabled, token_version)
  ├── 1:1 ── student_profiles (user_id FK, branch, grad_year, resume_path)
  ├── 1:1 ── recruiter_profiles (user_id FK, company_name, verified)
  └── 1:N ── jobs (id, recruiter_id FK, title, status)
               └── 1:N ── applications (id, job_id FK, student_id FK, status)
                            CONSTRAINT uq_job_student UNIQUE (job_id, student_id)`,
  },
];

const ONLINE_EXAM_DEMOS: DemoTab[] = [
  {
    id: 'dao',
    label: 'DAO + JDBC Pattern',
    summary: 'Interface-backed JDBC PreparedStatement query isolating SQL from MainApp console logic.',
    code: `public interface UserDAO {
  User authenticate(String email, String password);
  boolean registerStudent(User user);
}

// Inside UserDAOImpl.java
String sql = "SELECT id, name, role FROM users WHERE email = ? AND password = ?";
try (Connection con = DBUtil.getConnection();
     PreparedStatement ps = con.prepareStatement(sql)) {
  ps.setString(1, email);
  ps.setString(2, password);
  ResultSet rs = ps.executeQuery();
  // Map ResultSet -> User domain object
}`,
  },
  {
    id: 'mcq',
    label: 'MCQ Evaluation Flow',
    summary: 'Automated Core Java scoring loop comparing student selections against MySQL answer keys.',
    code: `int score = 0;
for (Question q : examQuestions) {
  String answer = readStudentChoice(scanner, q);
  if (q.getCorrectOption().equalsIgnoreCase(answer)) {
    score++;
  }
}
resultDAO.saveResult(studentId, examId, score, examQuestions.size());`,
  },
];

interface CaseStudyArchitectureProps {
  projectId: string;
}

export const CaseStudyArchitecture: React.FC<CaseStudyArchitectureProps> = ({ projectId }) => {
  const isCampusJobs = projectId === 'campus-jobs' || projectId === 'campusjobs';
  const nodes = isCampusJobs ? CAMPUSJOBS_NODES : ONLINE_EXAM_NODES;
  const demos = isCampusJobs ? CAMPUSJOBS_DEMOS : ONLINE_EXAM_DEMOS;

  const [activeNodeId, setActiveNodeId] = useState<string>(nodes[0].id);
  const [activeDemoId, setActiveDemoId] = useState<string>(demos[0].id);

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];
  const activeDemo = demos.find((d) => d.id === activeDemoId) || demos[0];

  return (
    <div className="space-y-6">
      {/* Interactive Architecture Pipeline */}
      <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-stream-text">
            <Server className="w-4 h-4 text-stream-red" aria-hidden="true" />
            <span>Interactive System Architecture</span>
          </div>
          <span className="font-mono text-[10px] text-stream-dim uppercase">
            Select any layer to inspect
          </span>
        </div>

        {/* Clickable Pipeline */}
        <div className="flex flex-wrap items-center gap-2">
          {nodes.map((node, idx) => {
            const isSelected = node.id === activeNode.id;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={`px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red ${
                    isSelected
                      ? 'bg-stream-red/15 border-stream-red text-stream-text'
                      : 'bg-stream-bg border-stream-border text-stream-muted hover:text-stream-text'
                  }`}
                >
                  <p className="font-mono text-xs font-bold">{node.label}</p>
                  <p className="font-mono text-[10px] text-stream-dim">{node.sublabel}</p>
                </button>
                {idx < nodes.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-stream-dim shrink-0 hidden sm:inline" aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Selected Layer Detail */}
        <div className="p-4 rounded-lg bg-stream-bg border border-stream-border space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-stream-red font-semibold">
            <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{activeNode.label} &mdash; {activeNode.sublabel}</span>
          </div>
          <p className="text-xs sm:text-sm text-stream-muted leading-relaxed">{activeNode.details}</p>
          <ul className="space-y-1 pt-1">
            {activeNode.highlights.map((item) => (
              <li key={item} className="text-xs text-stream-text/90 flex items-start gap-2">
                <span className="text-stream-red">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Synthetic Technical Demonstrations */}
      <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-stream-text">
            {isCampusJobs ? (
              <Lock className="w-4 h-4 text-stream-red" aria-hidden="true" />
            ) : (
              <Database className="w-4 h-4 text-stream-red" aria-hidden="true" />
            )}
            <span>Technical Demonstration (Synthetic Sample Data)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {demos.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDemoId(d.id)}
                className={`px-2.5 py-1 rounded font-mono text-[11px] border cursor-pointer transition-colors ${
                  d.id === activeDemo.id
                    ? 'bg-stream-red text-stream-text border-stream-red font-semibold'
                    : 'bg-stream-bg text-stream-muted border-stream-border hover:text-stream-text'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-stream-muted flex items-center gap-2">
          <Code2 className="w-3.5 h-3.5 text-stream-blue-highlight shrink-0" aria-hidden="true" />
          <span>{activeDemo.summary}</span>
        </p>

        <pre className="p-4 rounded-lg bg-[#050811] border border-stream-border text-[11px] sm:text-xs font-mono text-stream-text/95 overflow-x-auto leading-relaxed">
          <code>{activeDemo.code}</code>
        </pre>
      </div>
    </div>
  );
};
