import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Check, Copy, Terminal, FileCode } from 'lucide-react';
import { useSound } from '../../context/SoundContext';

interface SnippetTab {
  id: string;
  title: string;
  category: string;
  language: string;
  fileName: string;
  whyApproach: string;
  problemSolved: string;
  tradeOff: string;
  keyLearning: string;
  code: string;
}

export const BehindTheCode: React.FC = () => {
  const { playClick, playHover, playSuccess } = useSound();
  const [activeTab, setActiveTab] = useState<string>('java-service');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const snippets: SnippetTab[] = [
    {
      id: 'java-service',
      title: 'Transactional Service Layer',
      category: 'Java / Spring Boot',
      language: 'java',
      fileName: 'PlacementServiceImpl.java',
      whyApproach: 'Ensures strict transactional boundaries, prevents duplicate applications, and isolates business validation from presentation controllers.',
      problemSolved: 'Eliminates duplicate applications and invalid state persistence when students apply for campus recruitment drives.',
      tradeOff: 'Explicit service layer validation requires slightly more structured code, but provides modular, maintainable, and testable business logic.',
      keyLearning: 'Managing Spring transaction boundaries with @Transactional(readOnly = true) optimizes database read connection pooling.',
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
    },
    {
      id: 'error-handling',
      title: 'RFC-7807 Global Exception Handling',
      category: 'REST Architecture',
      language: 'java',
      fileName: 'GlobalExceptionHandler.java',
      whyApproach: 'Standardizes error serialization into RFC-7807 problem details so clients receive uniform machine-readable error contracts.',
      problemSolved: 'Stops leaky stack traces and disparate HTTP 500 error formats across distinct backend controllers.',
      tradeOff: 'Requires deliberate exception class hierarchy definition and mapping for all custom domain errors.',
      keyLearning: 'RFC-7807 ProblemDetail in Spring Boot enables clean client error parsing without manual Map payloads.',
      code: `@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ProblemDetail> handleNotFound(ResourceNotFoundException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                HttpStatus.NOT_FOUND, 
                ex.getMessage()
        );
        problem.setTitle("Resource Not Found");
        problem.setProperty("timestamp", Instant.now());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(problem);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ProblemDetail> handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail problem = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problem.setTitle("Validation Failed");
        Map<String, String> errors = ex.getBindingResult().getFieldErrors().stream()
                .collect(Collectors.toMap(FieldError::getField, FieldError::getDefaultMessage));
        problem.setProperty("invalidParams", errors);
        return ResponseEntity.badRequest().body(problem);
    }
}`
    },
    {
      id: 'sql-schema',
      title: 'Relational Indexing & Constraints',
      category: 'SQL & Database',
      language: 'sql',
      fileName: 'V1__init_accounts_schema.sql',
      whyApproach: 'Applies 3NF normalization with B-Tree indexes and optimistic lock versioning for high-concurrency data integrity.',
      problemSolved: 'Prevents full table scans on high-traffic queries and avoids lost-update concurrency anomalies.',
      tradeOff: 'Additional disk storage for composite B-Tree indexes in exchange for high-performance indexed lookups by email and status.',
      keyLearning: 'Composite indexes (email, status) must match the leftmost prefix of frequent WHERE predicates.',
      code: `-- Schema: Account and Audit Trail with Optimistic Lock
CREATE TABLE accounts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'USER',
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    version INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_accounts_email_status (email, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
    }
  ];

  const currentSnippet = snippets.find((s) => s.id === activeTab) || snippets[0];

  const handleCopyCode = () => {
    playClick();
    navigator.clipboard.writeText(currentSnippet.code).then(() => {
      setIsCopied(true);
      playSuccess();
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <section id="code" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="04"
        chapterTitle="code"
        title="BEHIND THE CODE"
        subtitle="Real engineering implementations demonstrating transactional boundaries, REST error contracts, and database schema rigor."
      />

      <div className="space-y-6">
        {/* Workspace IDE Container */}
        <div className="rounded-2xl bg-graphite border border-charcoal-border overflow-hidden shadow-2xl">
          {/* Editor Header Bar with File Tabs */}
          <div className="bg-obsidian px-4 sm:px-6 py-3 border-b border-charcoal-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto py-1">
              {snippets.map((snippet) => {
                const isActive = activeTab === snippet.id;
                return (
                  <button
                    key={snippet.id}
                    onClick={() => {
                      playClick();
                      setActiveTab(snippet.id);
                    }}
                    onMouseEnter={playHover}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-charcoal text-warm-white border-accent-rust/50 font-bold shadow-sm'
                        : 'bg-obsidian text-warm-stone hover:text-warm-white border-charcoal-border hover:bg-graphite'
                    }`}
                  >
                    <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-accent-rust' : 'text-warm-muted'}`} />
                    <span>{snippet.fileName}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="px-2 py-0.5 rounded text-[10px] bg-charcoal text-warm-stone border border-charcoal-border uppercase">NB / 27 &bull; CODE SAMPLE</span>
              <span className="text-[11px] text-accent-rust font-semibold uppercase">{currentSnippet.category}</span>
              <button
                onClick={handleCopyCode}
                onMouseEnter={playHover}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-charcoal hover:bg-charcoal-hover text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors cursor-pointer"
                title="Copy snippet to clipboard"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-accent-rust" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Grid: Code Editor (7 cols) + Technical Reasoning (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-charcoal-border">
            {/* Code Block */}
            <div className="lg:col-span-7 p-4 sm:p-6 bg-obsidian-deep overflow-x-auto">
              <pre className="font-mono text-xs text-warm-white leading-relaxed">
                <code>{currentSnippet.code}</code>
              </pre>
            </div>

            {/* Technical Reasoning Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-graphite space-y-5 font-mono">
              <div className="flex items-center gap-2 text-xs text-accent-rust font-bold tracking-wider uppercase border-b border-charcoal-border pb-3">
                <Terminal className="w-4 h-4" />
                <span>Engineering Reasoning</span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-warm-muted uppercase tracking-wider text-[10px] block mb-1">
                    WHY THIS APPROACH?
                  </span>
                  <p className="text-warm-white leading-relaxed font-sans text-xs">
                    {currentSnippet.whyApproach}
                  </p>
                </div>

                <div>
                  <span className="text-warm-stone uppercase tracking-wider text-[10px] block mb-1">
                    WHAT PROBLEM DOES IT SOLVE?
                  </span>
                  <p className="text-warm-stone leading-relaxed font-sans text-xs">
                    {currentSnippet.problemSolved}
                  </p>
                </div>

                <div>
                  <span className="text-warm-stone uppercase tracking-wider text-[10px] block mb-1">
                    WHAT TRADE-OFF WAS MADE?
                  </span>
                  <p className="text-warm-stone leading-relaxed font-sans text-xs">
                    {currentSnippet.tradeOff}
                  </p>
                </div>

                <div>
                  <span className="text-accent-rust uppercase tracking-wider text-[10px] block mb-1">
                    KEY TAKEAWAY:
                  </span>
                  <p className="text-warm-stone leading-relaxed font-sans text-xs">
                    {currentSnippet.keyLearning}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
