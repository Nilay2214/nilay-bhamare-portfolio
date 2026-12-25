import React, { useState, useRef } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { personalInfo, projects } from '../../data/portfolioData';

interface HistoryEntry {
  id: number;
  command: string;
  lines: string[];
}

const SUGGESTED_COMMANDS = ['help', 'about', 'skills', 'campusjobs', 'github', 'contact', 'clear'];

export const DeveloperTerminal: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [cmdHistory, setCmdHistory] = useState<string[]>(['help']);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>([
    {
      id: 1,
      command: 'help',
      lines: [
        'Available commands:',
        '  about       — Identity, degree & engineering focus',
        '  skills      — Backend, Frontend, Database & Tools',
        '  projects    — Featured repositories & case studies',
        '  campusjobs  — CampusJobs Spring Boot + JWT summary',
        '  github      — Public GitHub & LeetCode links',
        '  contact     — Email, LinkedIn & location',
        '  clear       — Reset terminal output',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef<number>(2);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev.slice(0, 24)]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setEntries([]);
      return;
    }

    let lines: string[];
    switch (cmd) {
      case 'help':
        lines = [
          'Available commands: about, skills, projects, campusjobs, github, contact, clear',
          'Tip: Use Up/Down arrow keys for command history.',
        ];
        break;
      case 'about':
        lines = [
          `${personalInfo.name} — ${personalInfo.role}`,
          `Education: ${personalInfo.degreeSummary} · Zeal College of Engineering (SPPU)`,
          `Focus: ${personalInfo.currentFocus}`,
        ];
        break;
      case 'skills':
        lines = [
          'Backend  : Core Java 17, Spring Boot, Spring MVC, Spring Security, JPA/Hibernate, JDBC, REST APIs',
          'Frontend : React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS',
          'Database : MySQL 8.0, SQL, Relational Schema Design (3NF)',
          'Tools    : Git, GitHub, Maven, Postman, Docker, Linux',
        ];
        break;
      case 'projects':
        lines = projects.map(
          (p) => `[${p.projectNumber}] ${p.title} (${p.category}) -> ${p.githubUrl}`
        );
        break;
      case 'campusjobs':
        lines = [
          'CampusJobs — Full-Stack Placement and Recruitment Platform',
          'Stack   : Java 17, Spring Boot 3.2.5, Spring Security (JWT + tokenVersion), React, MySQL 8.0',
          'Portals : Student, Recruiter, Admin (@PreAuthorize RBAC + %PDF- magic-byte validation)',
          `Repo    : ${projects[0]?.githubUrl}`,
        ];
        break;
      case 'github':
        lines = [
          `GitHub   : ${personalInfo.social.github}`,
          `LeetCode : ${personalInfo.social.leetcode}`,
          `CampusJobs       : ${projects[0]?.githubUrl}`,
          `OnlineExamSystem : ${projects[1]?.githubUrl}`,
        ];
        break;
      case 'contact':
        lines = [
          `Email    : ${personalInfo.email}`,
          `LinkedIn : ${personalInfo.social.linkedin}`,
          `Location : ${personalInfo.location} (Pune / Nashik preference)`,
        ];
        break;
      case 'coffee':
      case 'secret':
      case 'whoami':
        lines = ['Built with curiosity, coffee, Java and a lot of debugging.'];
        break;
      default:
        lines = [`Command not found: "${cmd}". Type "help" for available commands.`];
    }

    setEntries((prev) => [...prev, { id: nextId.current++, command: rawCmd.trim(), lines }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <div
      className="rounded-2xl bg-[#0B0C10] border border-stream-border overflow-hidden shadow-2xl"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window Header */}
      <div className="px-4 py-2.5 bg-stream-card border-b border-stream-border flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-stream-red/80" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-stream-muted/40" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-stream-dim/40" aria-hidden="true" />
          <span className="ml-2 font-mono text-[11px] text-stream-muted flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
            <span>nilay@originals:~</span>
          </span>
        </div>
        <span className="font-mono text-[10px] text-stream-dim hidden sm:inline">Interactive Shell</span>
      </div>

      {/* Output */}
      <div className="p-4 sm:p-5 font-mono text-xs space-y-3 max-h-[270px] overflow-y-auto">
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex items-center gap-2 text-stream-text">
              <span className="text-stream-red font-semibold">nilay@originals:~$</span>
              <span>{entry.command}</span>
            </div>
            <div className="pl-2 space-y-0.5 text-stream-muted">
              {entry.lines.map((line, i) => (
                <p key={i} className="break-words leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}

        {/* Prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <label htmlFor="dev-terminal-input" className="text-stream-red font-semibold shrink-0">
            nilay@originals:~$
          </label>
          <input
            id="dev-terminal-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command..."
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent text-stream-text placeholder:text-stream-dim focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Run terminal command"
            className="p-1 rounded bg-stream-surface hover:bg-stream-card border border-stream-border text-stream-muted hover:text-stream-text cursor-pointer shrink-0"
          >
            <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Suggested Command Chips */}
      <div className="px-4 py-2.5 bg-stream-surface/60 border-t border-stream-border flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] text-stream-dim mr-1">Try:</span>
        {SUGGESTED_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
            className="px-2 py-0.5 rounded bg-stream-card hover:bg-stream-red/20 border border-stream-border hover:border-stream-red/60 font-mono text-[10px] text-stream-muted hover:text-stream-text transition-colors cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};
