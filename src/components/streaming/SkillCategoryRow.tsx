import React from 'react';
import { ContentShelf } from './ContentShelf';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SkillCardData {
  name: string;
  tag: string;
  details: string;
}

const BACKEND_CARDS: SkillCardData[] = [
  {
    name: 'Core Java',
    tag: 'Language Foundation',
    details: 'OOP, Collections Framework, Generics, Streams API, Exception Handling & File I/O.',
  },
  {
    name: 'Spring Boot',
    tag: 'Application Framework',
    details: 'Layered architecture, Dependency Injection, Configuration Profiles & Actuator health.',
  },
  {
    name: 'Spring Security',
    tag: 'Auth & RBAC',
    details: 'Stateless JWT filters, tokenVersion revocation, @PreAuthorize & URL-level role guards.',
  },
  {
    name: 'REST APIs',
    tag: 'API Design',
    details: 'HTTP semantics, DTO serialization, request validation, pagination & RFC-7807 error contracts.',
  },
  {
    name: 'Hibernate and JPA',
    tag: 'ORM Persistence',
    details: 'Entity lifecycle, 1:N / M:N relationship mapping, derived queries & transaction boundaries.',
  },
  {
    name: 'Database Engineering',
    tag: 'MySQL & JDBC',
    details: '3NF relational schema design, foreign keys, indexing, SQL joins & PreparedStatement DAOs.',
  },
];

const FRONTEND_TOOL_CARDS: SkillCardData[] = [
  {
    name: 'React',
    tag: 'UI Architecture',
    details: 'Functional components, custom Hooks, protected route guards & API state synchronization.',
  },
  {
    name: 'JavaScript',
    tag: 'ES6+',
    details: 'Async/await, Fetch & Axios interceptors, modular utilities & DOM event handling.',
  },
  {
    name: 'TypeScript',
    tag: 'Type Safety',
    details: 'Strict interfaces, typed component props, discriminated unions & compile-time safety.',
  },
  {
    name: 'HTML and CSS',
    tag: 'Web Standards',
    details: 'Semantic landmarks, accessible forms, Flexbox, CSS Grid & Tailwind utility systems.',
  },
  {
    name: 'Git and GitHub',
    tag: 'Version Control',
    details: 'Feature branching, pull requests, merge conflict resolution & clean commit history.',
  },
  {
    name: 'Maven and Postman',
    tag: 'Build & API QA',
    details: 'Maven dependency lifecycle, JUnit/MockMvc test runs & Postman REST endpoint verification.',
  },
];

export const SkillCategoryRow: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const renderCard = (card: SkillCardData) => (
    <div
      key={card.name}
      className={`snap-start shrink-0 w-[76vw] sm:w-[290px] p-5 rounded-xl bg-stream-card border border-stream-border hover:border-stream-red/60 flex flex-col justify-between space-y-3 transition-all duration-200 ${
        prefersReducedMotion ? '' : 'md:hover:-translate-y-1'
      }`}
    >
      <div className="space-y-2">
        <span className="font-mono text-[10px] text-stream-red uppercase tracking-widest block">
          {card.tag}
        </span>
        <h3 className="text-base font-display font-bold text-stream-text">{card.name}</h3>
      </div>
      <p className="text-xs text-stream-muted leading-relaxed">{card.details}</p>
    </div>
  );

  return (
    <div id="skills">
      <ContentShelf
        rowLabel="My Tech Stack"
        title="Backend Engineering"
        subtitle="Server-side Java, Spring ecosystem, security, and relational persistence."
      >
        {BACKEND_CARDS.map(renderCard)}
      </ContentShelf>

      <ContentShelf
        rowLabel="My Tech Stack"
        title="Frontend and Tools"
        subtitle="Client interfaces, type-safe web development, version control, and API testing."
      >
        {FRONTEND_TOOL_CARDS.map(renderCard)}
      </ContentShelf>
    </div>
  );
};
