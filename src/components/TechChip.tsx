import type { IconType } from 'react-icons'
import { FaJava } from 'react-icons/fa'
import {
  SiAngular,
  SiBootstrap,
  SiBruno,
  SiC,
  SiChartdotjs,
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJasmine,
  SiJavascript,
  SiJira,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiReactivex,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiXampp,
} from 'react-icons/si'

/**
 * Technology name to icon, brand colour and website. Names match the ones used in
 * skills.ts and projects.ts. A name without an icon gets its initials instead.
 */
const TECH: Record<string, { Icon?: IconType; color?: string; url: string }> = {
  AJAX: { url: 'https://developer.mozilla.org/docs/Glossary/AJAX' },
  'Angular Material': { Icon: SiAngular, color: '#DD0031', url: 'https://material.angular.io' },
  Angular: { Icon: SiAngular, color: '#DD0031', url: 'https://angular.dev' },
  Bootstrap: { Icon: SiBootstrap, color: '#8B5FD0', url: 'https://getbootstrap.com' },
  Bruno: { Icon: SiBruno, color: '#F4AA41', url: 'https://www.usebruno.com' },
  C: { Icon: SiC, color: '#8FA3B8', url: 'https://en.cppreference.com/w/c' },
  'Chart.js': { Icon: SiChartdotjs, color: '#FF6384', url: 'https://www.chartjs.org' },
  CSS: { Icon: SiCss, color: '#8A5CD1', url: 'https://developer.mozilla.org/docs/Web/CSS' },
  Docker: { Icon: SiDocker, color: '#2496ED', url: 'https://www.docker.com' },
  Express: { Icon: SiExpress, color: 'var(--ink)', url: 'https://expressjs.com' },
  Git: { Icon: SiGit, color: '#F05032', url: 'https://git-scm.com' },
  GitHub: { Icon: SiGithub, color: 'var(--ink)', url: 'https://github.com' },
  GraphQL: { Icon: SiGraphql, color: '#E535AB', url: 'https://graphql.org' },
  HTML5: { Icon: SiHtml5, color: '#E34F26', url: 'https://developer.mozilla.org/docs/Web/HTML' },
  Jasmine: { Icon: SiJasmine, color: '#B564AC', url: 'https://jasmine.github.io' },
  Java: { Icon: FaJava, color: '#E76F00', url: 'https://www.java.com' },
  JavaScript: { Icon: SiJavascript, color: '#E5B800', url: 'https://developer.mozilla.org/docs/Web/JavaScript' },
  Jira: { Icon: SiJira, color: '#2684FF', url: 'https://www.atlassian.com/software/jira' },
  JWT: { Icon: SiJsonwebtokens, color: '#FB015B', url: 'https://jwt.io' },
  Karma: { url: 'https://karma-runner.github.io' },
  'MongoDB Compass': { Icon: SiMongodb, color: '#47A248', url: 'https://www.mongodb.com/products/tools/compass' },
  MongoDB: { Icon: SiMongodb, color: '#47A248', url: 'https://www.mongodb.com' },
  Mongoose: { Icon: SiMongoose, color: '#C94A4A', url: 'https://mongoosejs.com' },
  'MS Teams': { url: 'https://www.microsoft.com/microsoft-teams' },
  Multer: { url: 'https://github.com/expressjs/multer' },
  'MySQL Workbench': { Icon: SiMysql, color: '#4D8DB8', url: 'https://www.mysql.com/products/workbench/' },
  MySQL: { Icon: SiMysql, color: '#4D8DB8', url: 'https://www.mysql.com' },
  Netlify: { Icon: SiNetlify, color: '#20B2A6', url: 'https://www.netlify.com' },
  'Next.js': { Icon: SiNextdotjs, color: 'var(--ink)', url: 'https://nextjs.org' },
  'Node.js': { Icon: SiNodedotjs, color: '#4FA03D', url: 'https://nodejs.org' },
  Nodemailer: { url: 'https://nodemailer.com' },
  npm: { Icon: SiNpm, color: '#CB3837', url: 'https://www.npmjs.com' },
  PostgreSQL: { Icon: SiPostgresql, color: '#5B82EA', url: 'https://www.postgresql.org' },
  Postman: { Icon: SiPostman, color: '#FF6C37', url: 'https://www.postman.com' },
  React: { Icon: SiReact, color: '#3DB8DB', url: 'https://react.dev' },
  RxJS: { Icon: SiReactivex, color: '#D6409F', url: 'https://rxjs.dev' },
  Sass: { Icon: SiSass, color: '#CC6699', url: 'https://sass-lang.com' },
  SQL: { url: 'https://developer.mozilla.org/docs/Glossary/SQL' },
  StarUML: { url: 'https://staruml.io' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4', url: 'https://tailwindcss.com' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6', url: 'https://www.typescriptlang.org' },
  Vercel: { Icon: SiVercel, color: 'var(--ink)', url: 'https://vercel.com' },
  'Visual Paradigm': { url: 'https://www.visual-paradigm.com' },
  'VS Code': { url: 'https://code.visualstudio.com' },
  WebSocket: { url: 'https://developer.mozilla.org/docs/Web/API/WebSockets_API' },
  XAMPP: { Icon: SiXampp, color: '#FB7A24', url: 'https://www.apachefriends.org' },
}

/** First letters for the fallback monogram. */
function monogram(name: string): string {
  const cleaned = name.replace(/[().]/g, '')
  const words = cleaned.split(/[\s/-]+/).filter(Boolean)
  if (words.length === 1) return words[0].slice(0, 2)
  return (words[0][0] + words[1][0]).toUpperCase()
}

/** Icon (or graceful monogram placeholder) for a technology name. */
export function TechIcon({
  name,
  size = 16,
  color,
}: {
  name: string
  size?: number
  /** Replaces the brand colour. */
  color?: string
}) {
  const entry = TECH[name]
  if (entry?.Icon) {
    return <entry.Icon size={size} color={color ?? entry.color} aria-hidden="true" />
  }
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[3px] border border-line-soft bg-inset font-mono leading-none text-faint"
      style={{ width: size + 4, height: size, fontSize: size * 0.6 }}
      aria-hidden="true"
    >
      {monogram(name)}
    </span>
  )
}

/**
 * A `.chip` with a technology icon (or fallback monogram) in front of the
 * label — links out to the tech's official site/repo when known, otherwise
 * renders as a plain (non-interactive) chip. `plain` turns the link off, for
 * chips inside a card that is itself a link (a link can't contain another).
 */
export function TechChip({ name, plain }: { name: string; plain?: boolean }) {
  const href = plain ? undefined : TECH[name]?.url
  const content = (
    <>
      <TechIcon name={name} />
      {name}
    </>
  )
  if (!href) {
    return (
      <span className="chip !px-3 !py-1.5 gap-2">{content}</span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      title={`${name} ↗`}
      className="chip !px-3 !py-1.5 gap-2 transition-colors hover:border-accent hover:text-ink"
    >
      {content}
    </a>
  )
}
