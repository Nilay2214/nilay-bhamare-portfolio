import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Check, Copy, FileCode, Terminal } from 'lucide-react';

interface SnippetTab {
  id: string;
  title: string;
  category: string;
  fileName: string;
  whyApproach: string;
  problemSolved: string;
  tradeOff: string;
  code: string;
}

const SNIPPETS: SnippetTab[] = [
  {
    id: 'jwt-filter',
    title: 'Stateless JWT & Version Guard',
    category: 'Spring Security',
    fileName: 'JwtAuthenticationFilter.java',
    whyApproach:
      'Validates the HMAC-SHA token signature and compares the embedded tokenVersion claim against the persisted user record on each request.',
    problemSolved:
      'Allows immediate session invalidation on logout or password reset without maintaining a stateful session store.',
    tradeOff:
      'Adds one lightweight indexed user lookup per authenticated API request in exchange for reliable token revocation.',
    code: `@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            chain.doFilter(request, response);
            return;
        }

        String token = header.substring(7);
        String email = jwtService.extractSubject(token);
        Integer tokenVersion = jwtService.extractTokenVersion(token);

        userRepository.findByEmail(email).ifPresent(user -> {
            boolean versionMatches = Objects.equals(user.getTokenVersion(), tokenVersion);
            if (user.isEnabled() && versionMatches && jwtService.isSignatureValid(token)) {
                var auth = new UsernamePasswordAuthenticationToken(
                        user, null, user.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        });

        chain.doFilter(request, response);
    }
}`,
  },
  {
    id: 'rfc7807',
    title: 'RFC-7807 Global Exception Handler',
    category: 'REST Architecture',
    fileName: 'GlobalExceptionHandler.java',
    whyApproach:
      'Centralizes controller error mapping using Spring 6 ProblemDetail so every endpoint returns a consistent JSON error contract.',
    problemSolved:
      'Prevents raw stack traces and inconsistent HTTP 400/404 payloads across student, recruiter, and admin controllers.',
    tradeOff:
      'Requires explicit domain exception classes, but keeps controller methods clean and predictable for frontend consumers.',
    code: `@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ProblemDetail> handleNotFound(ResourceNotFoundException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                HttpStatus.NOT_FOUND, ex.getMessage());
        problem.setTitle("Resource Not Found");
        problem.setProperty("timestamp", Instant.now());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(problem);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ProblemDetail> handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail problem = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problem.setTitle("Validation Failed");
        Map<String, String> fieldErrors = ex.getBindingResult().getFieldErrors().stream()
                .collect(Collectors.toMap(
                        FieldError::getField,
                        err -> Objects.toString(err.getDefaultMessage(), "Invalid value"),
                        (first, second) -> first));
        problem.setProperty("errors", fieldErrors);
        return ResponseEntity.badRequest().body(problem);
    }
}`,
  },
  {
    id: 'jdbc-dao',
    title: 'Core Java JDBC DAO Pattern',
    category: 'Core Java & JDBC',
    fileName: 'UserDAOImpl.java',
    whyApproach:
      'Uses parameterized PreparedStatements and try-with-resources inside a dedicated DAO implementation.',
    problemSolved:
      'Prevents SQL injection and guarantees Connection and ResultSet resources close deterministically without ORM overhead.',
    tradeOff:
      'Requires explicit ResultSet-to-model mapping compared to Spring Data JPA, making SQL execution completely transparent.',
    code: `public class UserDAOImpl implements UserDAO {

    private static final String FIND_BY_EMAIL_SQL =
            "SELECT id, name, email, role FROM users WHERE email = ?";

    @Override
    public Optional<User> findByEmail(String email) {
        try (Connection conn = DBUtil.getConnection();
             PreparedStatement stmt = conn.prepareStatement(FIND_BY_EMAIL_SQL)) {

            stmt.setString(1, email);
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    User user = new User(
                            rs.getInt("id"),
                            rs.getString("name"),
                            rs.getString("email"),
                            rs.getString("role"));
                    return Optional.of(user);
                }
            }
        } catch (SQLException e) {
            throw new DataAccessException("Failed to query user by email", e);
        }
        return Optional.empty();
    }
}`,
  },
];

const JAVA_KEYWORDS = new Set([
  'public', 'private', 'protected', 'class', 'interface', 'implements', 'extends',
  'return', 'if', 'else', 'new', 'final', 'static', 'void', 'try', 'catch',
  'throw', 'throws', 'boolean', 'var', 'null', 'true', 'false'
]);

const highlightLine = (line: string): React.ReactNode[] => {
  const tokens = line.split(/(\s+|@[A-Za-z0-9_]+|"[^"]*"|\/\/.*$|[(){}[\].,;<>])/g).filter(Boolean);
  return tokens.map((token, idx) => {
    if (token.startsWith('//')) {
      return <span key={idx} className="text-chalk-dim italic">{token}</span>;
    }
    if (token.startsWith('"') && token.endsWith('"')) {
      return <span key={idx} className="text-bronze">{token}</span>;
    }
    if (token.startsWith('@')) {
      return <span key={idx} className="text-chalk-ash font-medium">{token}</span>;
    }
    if (JAVA_KEYWORDS.has(token)) {
      return <span key={idx} className="text-chalk font-semibold">{token}</span>;
    }
    if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) {
      return <span key={idx} className="text-chalk/85">{token}</span>;
    }
    return <span key={idx} className="text-chalk-ash">{token}</span>;
  });
};

export const BehindTheCode: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(SNIPPETS[0].id);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const currentSnippet = SNIPPETS.find((s) => s.id === activeTab) || SNIPPETS[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSnippet.code).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <section id="code" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="04"
        chapterTitle="behind the code"
        title="Backend Implementation"
        subtitle="Representative Java, Spring Boot, and JDBC patterns emphasizing security, error contracts, and clean persistence."
      />

      <div className="rounded-2xl bg-charcoal border border-hairline overflow-hidden">
        <div className="bg-stage px-4 sm:px-6 py-3 border-b border-hairline flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {SNIPPETS.map((snippet) => {
              const isActive = activeTab === snippet.id;
              return (
                <button
                  key={snippet.id}
                  type="button"
                  onClick={() => setActiveTab(snippet.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer border shrink-0 ${
                    isActive
                      ? 'bg-charcoal-elevated text-chalk border-bronze/60 font-semibold'
                      : 'bg-stage text-chalk-ash hover:text-chalk border-hairline'
                  }`}
                >
                  <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-bronze' : 'text-chalk-dim'}`} />
                  <span>{snippet.fileName}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-[11px] text-bronze uppercase hidden sm:inline">
              {currentSnippet.category}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              aria-label="Copy code snippet"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-charcoal-elevated hover:bg-charcoal-hover text-chalk-ash hover:text-chalk border border-hairline transition-colors cursor-pointer"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-bronze" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline">
          <div className="lg:col-span-7 p-4 sm:p-6 bg-stage-deep overflow-x-auto">
            <pre className="font-mono text-xs leading-relaxed">
              <code>
                {currentSnippet.code.split('\n').map((line, i) => (
                  <div key={i} className="table-row">
                    <span className="table-cell pr-4 text-right select-none text-chalk-dim/50 w-8">
                      {i + 1}
                    </span>
                    <span className="table-cell">{highlightLine(line)}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 bg-charcoal space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-chalk font-bold tracking-wider uppercase border-b border-hairline pb-3">
              <Terminal className="w-4 h-4 text-bronze" />
              <span>{currentSnippet.title}</span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-mono text-chalk-dim uppercase tracking-wider block mb-1">
                  Design Rationale
                </span>
                <p className="text-chalk leading-relaxed text-xs sm:text-sm">
                  {currentSnippet.whyApproach}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono text-chalk-dim uppercase tracking-wider block mb-1">
                  Problem Addressed
                </span>
                <p className="text-chalk-ash leading-relaxed text-xs sm:text-sm">
                  {currentSnippet.problemSolved}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono text-bronze uppercase tracking-wider block mb-1">
                  Trade-off
                </span>
                <p className="text-chalk-ash leading-relaxed text-xs sm:text-sm">
                  {currentSnippet.tradeOff}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
