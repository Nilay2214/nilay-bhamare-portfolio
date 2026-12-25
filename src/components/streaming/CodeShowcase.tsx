import React, { useState } from 'react';
import { ContentShelf } from './ContentShelf';
import { Check, Copy, FileCode, Terminal, ChevronDown, ChevronUp } from 'lucide-react';

interface CodeCardItem {
  id: string;
  fileName: string;
  category: string;
  title: string;
  summary: string;
  code: string;
}

const CODE_CARDS: CodeCardItem[] = [
  {
    id: 'jwt-filter',
    fileName: 'JwtAuthenticationFilter.java',
    category: 'Spring Security',
    title: 'Stateless JWT & Version Guard',
    summary: 'Validates HMAC-SHA signature and compares tokenVersion against persisted user state.',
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
    fileName: 'GlobalExceptionHandler.java',
    category: 'REST Contracts',
    title: 'RFC-7807 Global Exception Handler',
    summary: 'Maps domain and validation failures into standardized Spring ProblemDetail responses.',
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
    fileName: 'UserDAOImpl.java',
    category: 'Core Java & JDBC',
    title: 'Core Java JDBC DAO Pattern',
    summary: 'Uses parameterized PreparedStatements and try-with-resources for safe MySQL queries.',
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
    if (token.startsWith('//')) return <span key={idx} className="text-stream-dim italic">{token}</span>;
    if (token.startsWith('"') && token.endsWith('"')) return <span key={idx} className="text-emerald-300">{token}</span>;
    if (token.startsWith('@')) return <span key={idx} className="text-stream-red font-medium">{token}</span>;
    if (JAVA_KEYWORDS.has(token)) return <span key={idx} className="text-stream-text font-semibold">{token}</span>;
    if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) return <span key={idx} className="text-amber-200/90">{token}</span>;
    return <span key={idx} className="text-stream-muted">{token}</span>;
  });
};

export const CodeShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(CODE_CARDS[0].id);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const current = CODE_CARDS.find((c) => c.id === activeId) || CODE_CARDS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <div id="code">
      <ContentShelf
        rowLabel="Row 05"
        title="Behind the Code"
        subtitle="Select any Java engineering card to inspect the implementation below."
      >
        {CODE_CARDS.map((card) => {
          const isSelected = card.id === activeId;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveId(card.id)}
              className={`snap-start shrink-0 w-[82vw] sm:w-[360px] text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-stream-card-hover border-stream-red shadow-lg'
                  : 'bg-stream-card border-stream-border hover:border-stream-muted/60'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-stream-red uppercase font-semibold">{card.category}</span>
                  <FileCode className="w-3.5 h-3.5 text-stream-muted" />
                </div>
                <h3 className="text-base font-display font-bold text-stream-text">{card.title}</h3>
                <p className="text-xs text-stream-muted leading-relaxed">{card.summary}</p>
              </div>
              <span className="text-[11px] font-mono text-stream-dim">{card.fileName}</span>
            </button>
          );
        })}
      </ContentShelf>

      {/* Active Code Editor Window */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-8">
        <div className="rounded-xl bg-stream-surface border border-stream-border overflow-hidden shadow-xl">
          <div className="px-4 sm:px-6 py-3 bg-stream-card border-b border-stream-border flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-stream-red/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-stream-muted/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-stream-dim/40" />
              </div>
              <span className="flex items-center gap-2 text-stream-text font-semibold truncate">
                <Terminal className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                <span className="truncate">{current.fileName}</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-stream-surface border border-stream-border text-[10px] text-stream-red uppercase shrink-0">
                Java
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                aria-expanded={isExpanded}
                aria-label={isExpanded ? 'Collapse code view' : 'Expand code view'}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-stream-surface hover:bg-stream-card-hover text-stream-muted hover:text-stream-text border border-stream-border transition-colors cursor-pointer"
              >
                {isExpanded ? <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" /> : <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />}
                <span className="hidden sm:inline">{isExpanded ? 'Collapse' : 'Expand'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy code snippet"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stream-surface hover:bg-stream-card-hover text-stream-muted hover:text-stream-text border border-stream-border transition-colors cursor-pointer"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {isExpanded && (
            <div className="p-3.5 sm:p-6 overflow-x-auto bg-stream-bg">
              <pre className="font-mono text-[11px] sm:text-xs leading-relaxed">
                <code>
                  {current.code.split('\n').map((line, i) => (
                    <div key={i} className="table-row">
                      <span className="table-cell pr-4 text-right select-none text-stream-dim w-8">
                        {i + 1}
                      </span>
                      <span className="table-cell">{highlightLine(line)}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
