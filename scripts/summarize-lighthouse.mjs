import { appendFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const dir = resolve('artifacts/lighthouse');
if (!existsSync(dir)) {
  process.stdout.write('No Lighthouse report directory found; skipping summary.\\n');
  process.exit(0);
}

const files = readdirSync(dir).filter((name) => name.endsWith('.json')).sort();
const categories = [
  ['performance', 'Perf'],
  ['accessibility', 'A11y'],
  ['best-practices', 'Best practices'],
  ['seo', 'SEO'],
];
const metrics = [
  ['first-contentful-paint', 'FCP'],
  ['largest-contentful-paint', 'LCP'],
  ['total-blocking-time', 'TBT'],
  ['cumulative-layout-shift', 'CLS'],
  ['speed-index', 'Speed Index'],
];

const formatMetric = (audit, id) => {
  if (!audit) return '—';
  if (audit.displayValue) return audit.displayValue;
  if (typeof audit.numericValue !== 'number') return '—';
  if (id === 'cumulative-layout-shift') return audit.numericValue.toFixed(3);
  if (id === 'total-blocking-time') return `${Math.round(audit.numericValue)} ms`;
  return `${(audit.numericValue / 1000).toFixed(2)} s`;
};

const rows = [];
for (const file of files) {
  try {
    const report = JSON.parse(readFileSync(resolve(dir, file), 'utf8'));
    const scoreCells = categories.map(([id]) => {
      const score = report.categories?.[id]?.score;
      return typeof score === 'number' ? String(Math.round(score * 100)) : '—';
    });
    const metricCells = metrics.map(([id]) => formatMetric(report.audits?.[id], id));
    const [device, route] = file.replace('.json', '').split('-');
    rows.push({
      route: route ?? 'unknown',
      device: device ?? 'unknown',
      cells: [...scoreCells, ...metricCells],
    });
  } catch (error) {
    process.stderr.write(`Could not parse ${file}: ${error.message}\\n`);
  }
}

const headings = ['Route', 'Device', ...categories.map(([, label]) => label), ...metrics.map(([, label]) => label)];
const table = [
  `| ${headings.join(' | ')} |`,
  `| ${headings.map(() => '---').join(' | ')} |`,
  ...rows.map((row) => `| ${[row.route, row.device, ...row.cells].join(' | ')} |`),
];
const summary = [
  '# Lighthouse Baseline — Performance & Accessibility',
  '',
  `Reports generated: ${rows.length}/10`,
  '',
  'Scores are 0–100. FCP/LCP/Speed Index are seconds; TBT is milliseconds; CLS is unitless.',
  '',
  ...table,
  '',
  'Full JSON reports are stored alongside this summary in the workflow artifact.',
  '',
].join('\\n');

writeFileSync(resolve(dir, 'SUMMARY.md'), summary);
process.stdout.write(summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
