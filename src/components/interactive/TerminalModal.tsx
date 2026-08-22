import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';
import { personalInfo, skillCategories, projects, education, codingProfiles } from '../../data/portfolioData';
import { useSound } from '../../context/SoundContext';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface CommandHistoryItem {
  command: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose, onOpenResume }) => {
  const { playTerminalKey, playSuccess, playClick } = useSound();
  const [input, setInput] = useState<string>('');
  const [isMaximized, setIsMaximized] = useState<boolean>(false);
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="text-warm-stone space-y-1">
          <p className="text-warm-white font-bold">
            Nilay Bhamare // Developer CLI (v2.4.0)
          </p>
          <p className="text-warm-muted text-xs">
            Type <span className="text-accent-blue font-mono font-semibold">help</span> to inspect candidate data, or explore commands directly.
          </p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    playSuccess();

    let output: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs text-warm-stone">
            <p className="text-warm-white font-semibold mb-1">Supported Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
              <div><span className="text-accent-blue font-mono">about</span> &mdash; Candidate summary</div>
              <div><span className="text-accent-blue font-mono">skills</span> &mdash; Technical matrix</div>
              <div><span className="text-accent-blue font-mono">projects</span> &mdash; Engineering projects</div>
              <div><span className="text-accent-blue font-mono">stats</span> &mdash; LeetCode &amp; GitHub</div>
              <div><span className="text-accent-blue font-mono">education</span> &mdash; Degree &amp; coursework</div>
              <div><span className="text-accent-blue font-mono">resume</span> &mdash; Open verified resume</div>
              <div><span className="text-accent-blue font-mono">contact</span> &mdash; Direct email &amp; links</div>
              <div><span className="text-accent-blue font-mono">sudo hire-me</span> &mdash; Executive evaluation</div>
              <div><span className="text-accent-blue font-mono">clear</span> &mdash; Clear output</div>
              <div><span className="text-accent-blue font-mono">exit</span> &mdash; Close terminal</div>
            </div>
          </div>
        );
        break;

      case 'about':
        output = (
          <div className="space-y-2 text-xs text-warm-stone">
            <p className="font-bold text-warm-white">{personalInfo.name} &mdash; {personalInfo.role}</p>
            <p className="text-warm-muted">{personalInfo.tagline}</p>
            <div className="border-l-2 border-charcoal-border pl-3 space-y-1 text-warm-stone">
              {personalInfo.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-3 text-xs text-warm-stone">
            {skillCategories.map((cat, idx) => (
              <div key={idx}>
                <p className="text-accent-blue font-semibold">{cat.title}:</p>
                <p className="text-warm-stone">{cat.skills.map((s) => s.name).join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs text-warm-stone">
            <p className="text-warm-white font-semibold">Verified Projects:</p>
            {projects.map((p, idx) => (
              <div key={idx} className="p-2.5 rounded bg-charcoal border border-charcoal-border">
                <p className="text-warm-white font-semibold">{p.title}</p>
                <p className="text-warm-stone text-[11px]">{p.tagline}</p>
                <p className="text-warm-muted font-mono text-[10px] mt-1">Tech: {p.technologies.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'stats':
        output = (
          <div className="space-y-2 text-xs text-warm-stone">
            {codingProfiles.map((cp, idx) => (
              <div key={idx} className="p-2.5 rounded bg-charcoal border border-charcoal-border">
                <p className="text-accent-amber font-bold">{cp.platform} (@{cp.handle}):</p>
                <p className="text-warm-white text-[11px] mt-1">{cp.verifiedDetails}</p>
                <p className="text-warm-muted font-mono text-[10px] mt-1">Focus: {cp.keyTopics.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-2 text-xs text-warm-stone">
            {education.map((edu, idx) => (
              <div key={idx}>
                <p className="text-warm-white font-bold">{edu.degree}</p>
                <p className="text-warm-stone">{edu.institution} ({edu.period})</p>
                <p className="text-accent-blue font-mono">{edu.university}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'resume':
        output = (
          <div className="text-xs text-accent-blue font-mono">
            Opening resume viewer...
          </div>
        );
        setTimeout(() => {
          onOpenResume();
        }, 300);
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs text-warm-stone font-mono">
            <p><span className="text-accent-blue">Email:</span> {personalInfo.email}</p>
            <p><span className="text-accent-blue">GitHub:</span> {personalInfo.social.github}</p>
            <p><span className="text-accent-blue">LinkedIn:</span> {personalInfo.social.linkedin}</p>
            <p><span className="text-accent-blue">LeetCode:</span> {personalInfo.social.leetcode}</p>
          </div>
        );
        break;

      case 'sudo hire-me':
      case 'hire-me':
        output = (
          <div className="p-3.5 rounded-lg bg-charcoal border border-charcoal-border text-xs space-y-1.5 text-warm-stone">
            <p className="font-bold text-accent-blue font-mono">EVALUATION SUMMARY</p>
            <p>Nilay Bhamare is actively interviewing for Full-Stack, Java Backend, and Software Engineering roles.</p>
            <p className="text-warm-stone">Strengths: Solid OOP fundamentals, Spring Boot REST architectures, clean TypeScript/React implementation, and problem-solving discipline.</p>
            <p className="font-mono text-warm-white pt-1">Status: Ready for immediate engineering impact.</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'exit':
      case 'close':
      case 'quit':
        onClose();
        return;

      default:
        output = (
          <div className="text-xs text-rose-400 font-mono">
            Command not recognized: {cmd}. Type <span className="text-accent-blue font-semibold">help</span> for supported commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (input.trim()) {
        handleCommand(input);
        setInput('');
      }
    } else {
      playTerminalKey();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terminal-modal-title"
    >
      <div
        className={`bg-graphite border border-charcoal-border rounded-xl shadow-2xl flex flex-col transition-all duration-300 overflow-hidden font-mono ${
          isMaximized ? 'w-full h-full max-w-none max-h-none rounded-none' : 'w-full max-w-2xl h-[480px]'
        }`}
      >
        {/* Terminal Header */}
        <div className="bg-obsidian px-4 py-3 border-b border-charcoal-border flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-3.5 h-3.5 text-accent-blue" />
            <span id="terminal-modal-title" className="text-xs font-semibold text-warm-white">
              nilay@terminal: ~ (Developer CLI)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playClick();
                setIsMaximized(!isMaximized);
              }}
              aria-label={isMaximized ? 'Restore window size' : 'Maximize window size'}
              className="p-1 rounded text-warm-muted hover:text-warm-white hover:bg-charcoal"
            >
              {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              aria-label="Close terminal"
              className="p-1 rounded text-warm-muted hover:text-rose-400 hover:bg-charcoal"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Logs */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="flex-1 p-4 overflow-y-auto space-y-3 bg-obsidian-deep text-warm-stone text-xs"
        >
          {history.map((item, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex items-center gap-2 text-warm-muted font-mono">
                <span className="text-accent-blue font-bold">nilay@portfolio:~$</span>
                <span className="text-warm-white font-semibold">{item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-obsidian border-t border-charcoal-border flex items-center gap-2">
          <span className="text-accent-blue text-xs font-bold font-mono">nilay@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help', 'skills', 'projects', 'sudo hire-me'..."
            className="flex-1 bg-transparent text-xs font-mono text-warm-white placeholder-warm-muted focus:outline-none"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            onClick={() => {
              if (input.trim()) {
                handleCommand(input);
                setInput('');
              }
            }}
            aria-label="Execute command"
            className="p-1.5 rounded bg-charcoal text-warm-muted hover:text-warm-white"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
