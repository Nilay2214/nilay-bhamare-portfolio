import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TechNode {
  id: string;
  label: string;
  group: 'Backend' | 'Frontend' | 'Database' | 'Tools';
  detail: string;
  connectedTo: string[];
}

const NODES: TechNode[] = [
  {
    id: 'java',
    label: 'Java 17',
    group: 'Backend',
    detail: 'Core OOP, Collections, Streams, Generics, and exception-safe domain modeling.',
    connectedTo: ['spring-boot', 'jdbc', 'maven'],
  },
  {
    id: 'spring-boot',
    label: 'Spring Boot',
    group: 'Backend',
    detail: 'Layered REST services (Controller, Service, Repository, DTO) with startup config validation.',
    connectedTo: ['java', 'spring-security', 'jpa', 'react'],
  },
  {
    id: 'spring-security',
    label: 'Spring Security / JWT',
    group: 'Backend',
    detail: 'Stateless HMAC-SHA JWT filter, tokenVersion revocation, and @PreAuthorize RBAC.',
    connectedTo: ['spring-boot', 'react'],
  },
  {
    id: 'jpa',
    label: 'Hibernate / JPA',
    group: 'Backend',
    detail: 'Entity lifecycle, relational mappings, and @Transactional boundaries.',
    connectedTo: ['spring-boot', 'mysql'],
  },
  {
    id: 'jdbc',
    label: 'JDBC & DAO',
    group: 'Backend',
    detail: 'Direct PreparedStatement queries, DBUtil pooling, and DAO pattern in OnlineExamSystem.',
    connectedTo: ['java', 'mysql'],
  },
  {
    id: 'react',
    label: 'React & TypeScript',
    group: 'Frontend',
    detail: 'Type-safe component architecture, Hooks, and role-guarded client portals.',
    connectedTo: ['spring-boot', 'spring-security', 'tailwind'],
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    group: 'Frontend',
    detail: 'Responsive design tokens, clean editorial layouts, and accessible focus states.',
    connectedTo: ['react'],
  },
  {
    id: 'mysql',
    label: 'MySQL 8.0',
    group: 'Database',
    detail: 'Normalized 3NF InnoDB schemas, foreign-key integrity, and indexed queries.',
    connectedTo: ['jpa', 'jdbc', 'docker'],
  },
  {
    id: 'maven',
    label: 'Maven & Git',
    group: 'Tools',
    detail: 'Dependency lifecycle, Surefire tests, branching, and GitHub workflows.',
    connectedTo: ['java', 'postman'],
  },
  {
    id: 'postman',
    label: 'Postman',
    group: 'Tools',
    detail: 'REST endpoint verification with JWT bearer headers and payload validation.',
    connectedTo: ['maven', 'spring-boot'],
  },
  {
    id: 'docker',
    label: 'Docker & Linux',
    group: 'Tools',
    detail: 'Containerized backend + MySQL environments and CLI process management.',
    connectedTo: ['mysql', 'spring-boot'],
  },
];

const GROUP_STYLES: Record<TechNode['group'], string> = {
  Backend: 'text-stream-red border-stream-red/40 bg-stream-red/10',
  Frontend: 'text-sky-300 border-sky-400/35 bg-sky-400/10',
  Database: 'text-amber-300 border-amber-400/35 bg-amber-400/10',
  Tools: 'text-emerald-300 border-emerald-400/35 bg-emerald-400/10',
};

export const TechConstellation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('spring-boot');

  const selected = NODES.find((n) => n.id === selectedId) || NODES[0];
  const groups: TechNode['group'][] = ['Backend', 'Frontend', 'Database', 'Tools'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {groups.map((group) => {
          const groupNodes = NODES.filter((n) => n.group === group);
          return (
            <div
              key={group}
              className="p-4 rounded-xl bg-stream-card/80 border border-stream-border space-y-3"
            >
              <div className="flex items-center justify-between border-b border-stream-border pb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase border ${GROUP_STYLES[group]}`}>
                  {group}
                </span>
                <span className="font-mono text-[10px] text-stream-dim">{groupNodes.length} nodes</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {groupNodes.map((node, idx) => {
                  const isSelected = node.id === selected.id;
                  const isConnected = selected.connectedTo.includes(node.id);
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { y: [0, idx % 2 === 0 ? -2.5 : 2.5, 0] }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : { duration: 3.4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red ${
                        isSelected
                          ? 'bg-stream-red text-stream-text border-stream-red shadow-[0_0_16px_rgba(229,9,20,0.3)] font-semibold'
                          : isConnected
                          ? 'bg-stream-surface text-stream-text border-stream-red/60'
                          : 'bg-stream-bg text-stream-muted border-stream-border hover:text-stream-text'
                      }`}
                    >
                      {node.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Node Detail Panel */}
      <div className="p-5 rounded-xl bg-stream-surface border border-stream-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-stream-red font-semibold">
              {selected.group} Node
            </span>
            <span className="text-stream-dim">&bull;</span>
            <h3 className="font-display font-bold text-base text-stream-text">{selected.label}</h3>
          </div>
          <p className="text-xs sm:text-sm text-stream-muted">{selected.detail}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className="font-mono text-[10px] text-stream-dim mr-1">Connected:</span>
          {selected.connectedTo.map((cid) => {
            const target = NODES.find((n) => n.id === cid);
            if (!target) return null;
            return (
              <button
                key={cid}
                type="button"
                onClick={() => setSelectedId(cid)}
                className="px-2 py-1 rounded bg-stream-card hover:bg-stream-card-hover border border-stream-border font-mono text-[10px] text-stream-text cursor-pointer"
              >
                {target.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
