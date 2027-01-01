import type { ProjectEntry } from './types'

const repo = (name: string) => ({
  label: 'View the code',
  url: `https://github.com/hamayari15/${name}`,
})

/**
 * Array order is display order, with `featured: true` first.
 * Pictures go in public/projects/<id>/.
 */
export const projects: ProjectEntry[] = [
  {
    id: 'flowboard',
    name: 'FlowBoard',
    tagline:
      'A task tracking app where teams organise their work into workspaces, projects and Kanban boards, with invitations and statistics for each workspace.',
    context: 'Team project, two developers',
    period: '2025–2026',
    domain: 'fullstack',
    featured: true,
    description: [
      'FlowBoard follows the way a team actually works: a workspace holds projects, a project holds sprints, and each sprint is a board with four columns, from To do to Done. Tasks carry a priority, an assignee, labels and comments.',
      'The board is built with Angular CDK drag and drop. Moving a card saves its new column and position to the Express API, and if the change cannot be saved the board reloads, so what you see matches the database.',
      'Each workspace has its own statistics page, with charts for task status, priorities and how the work is shared between members. New members are invited by email, several at a time if needed.',
    ],
    highlights: [
      'Kanban board with drag and drop between columns, plus task creation, editing and comments.',
      'Sprints with a goal, start and end dates, and a planning, active or completed status.',
      'Statistics for each workspace and project, drawn with Chart.js.',
      'Email invitations to workspaces and projects, sent with Nodemailer.',
      'Register and login with JWT and bcrypt, with route guards in the Angular app.',
    ],
    flow: [
      { label: 'Angular app', detail: 'Board, forms and charts' },
      { label: 'Express API', detail: 'Workspaces, boards, tasks' },
      { label: 'Mongoose', detail: 'Models and validation' },
      { label: 'MongoDB', detail: 'Stores the data' },
    ],
    media: [
      { type: 'image', src: '/projects/flowboard/board.webp', alt: 'FlowBoard sprint board with To do, In progress, In review and Done columns', caption: 'A sprint board with its four columns' },
      { type: 'image', src: '/projects/flowboard/workspaces.webp', alt: 'FlowBoard list of workspaces with their members and actions', caption: 'Workspaces' },
      { type: 'image', src: '/projects/flowboard/stats.webp', alt: 'FlowBoard workspace overview with totals, project status and team performance charts', caption: 'Workspace statistics' },
      { type: 'image', src: '/projects/flowboard/task.webp', alt: 'FlowBoard task details window with description, priority and assignee', caption: 'Task details' },
      { type: 'image', src: '/projects/flowboard/sprints.webp', alt: 'FlowBoard project page listing its sprints with progress', caption: 'Sprints of a project' },
    ],
    phones: [
      { type: 'image', src: '/projects/flowboard/projects-phone.webp', alt: 'FlowBoard project list on a phone', caption: 'Projects' },
      { type: 'image', src: '/projects/flowboard/workspaces-phone.webp', alt: 'FlowBoard workspaces on a phone', caption: 'Workspaces' },
    ],
    links: [repo('FlowBoard')],
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Angular Material', 'Chart.js', 'JWT', 'Nodemailer'],
  },
  {
    id: 'learnify',
    name: 'LearniFy',
    tagline:
      'A training management platform: participants register for training sessions, and administrators run everything from a full back office.',
    context: 'End-of-studies internship project at CNI',
    period: '2024–2026',
    domain: 'fullstack',
    featured: true,
    description: [
      'LearniFy covers a training centre from both sides. Participants browse the open sessions, register and follow the status of each registration. Administrators create sessions, accept or refuse registrations, and answer contact messages by email.',
      'The admin dashboard turns the data into charts: registrations by status, trainings by mode (in person, online or hybrid), and how registrations and participants change over time.',
      'The whole interface is available in English and French, and it adapts to phones, including the back office.',
    ],
    highlights: [
      'Separate spaces for administrators and participants, each with its own navigation.',
      'Create, edit, archive and restore training sessions, with search, filters and pagination.',
      'Participant statistics by age, gender and activity, drawn with Chart.js.',
      'English and French interface with ngx-translate.',
      'Profile pictures uploaded with Multer, and welcome emails sent with Nodemailer.',
    ],
    flow: [
      { label: 'Angular app', detail: 'Admin and participant spaces' },
      { label: 'Express API', detail: 'Routes and controllers' },
      { label: 'Mongoose', detail: 'Models and validation' },
      { label: 'MongoDB', detail: 'Stores the data' },
    ],
    media: [
      { type: 'image', src: '/projects/learnify/dashboard.webp', alt: 'LearniFy admin dashboard in French with totals and registration charts', caption: 'Admin dashboard, in French' },
      { type: 'image', src: '/projects/learnify/trainings.webp', alt: 'LearniFy table of training sessions with mode, dates and actions', caption: 'Training sessions' },
      { type: 'image', src: '/projects/learnify/growth.webp', alt: 'LearniFy participant statistics with growth by day, age and gender', caption: 'Participant statistics' },
      { type: 'image', src: '/projects/learnify/profile.webp', alt: 'LearniFy participant profile with registration totals', caption: 'Participant profile' },
    ],
    phones: [
      { type: 'image', src: '/projects/learnify/home-phone.webp', alt: 'LearniFy home page on a phone', caption: 'Home page' },
      { type: 'image', src: '/projects/learnify/trainings-phone.webp', alt: 'LearniFy available trainings on a phone', caption: 'Available trainings' },
      { type: 'image', src: '/projects/learnify/dashboard-phone.webp', alt: 'LearniFy admin dashboard on a phone', caption: 'Dashboard' },
    ],
    links: [repo('Gestion-des-formations-LearniFy')],
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Angular Material', 'Chart.js', 'JWT', 'Multer'],
  },
  {
    id: 'carthage-to-sahara',
    name: 'Carthage to Sahara Guide',
    tagline:
      'A travel guide to Tunisia, from the ruins of Carthage to the dunes of the Sahara, in four languages.',
    context: 'Solo project, live site',
    period: '2026',
    domain: 'frontend',
    featured: true,
    description: [
      'A static site that presents six destinations across Tunisia, three regional trails, local dishes and practical travel tips. Each destination has its own page with highlights, advice and a card of quick facts.',
      'The language switcher covers English, French, Italian and Spanish. Translations live in JSON files that are loaded when needed, and the chosen language is remembered between visits.',
    ],
    highlights: [
      'Six destination pages, from Bizerte and Dougga to El Jem and Djerba.',
      'Four languages, switched without reloading the page.',
      'Responsive layout built with Bootstrap 5 and a custom theme.',
      'Photos compressed to WebP, hosted on GitHub Pages.',
    ],
    media: [
      { type: 'image', src: '/projects/carthage-to-sahara/home.webp', alt: 'Carthage to Sahara home page with a sunset photo of Djerba', caption: 'Home page' },
      { type: 'image', src: '/projects/carthage-to-sahara/el-jem.webp', alt: 'El Jem destination page with an overview and quick facts', caption: 'The El Jem page' },
    ],
    phones: [
      { type: 'image', src: '/projects/carthage-to-sahara/home-phone.webp', alt: 'Carthage to Sahara home page on a phone', caption: 'Home page' },
    ],
    links: [
      { label: 'Visit the site', url: 'https://hamayari15.github.io/carthage-to-sahara-guide/' },
      repo('carthage-to-sahara-guide'),
    ],
    stack: ['HTML5', 'Bootstrap', 'CSS', 'JavaScript'],
  },
  {
    id: 'blog-api',
    name: 'Blog API',
    tagline:
      'A REST API for a blog: authors register, log in and manage their articles, with image uploads.',
    context: 'Solo project',
    period: '2026',
    domain: 'backend',
    featured: false,
    description: [
      'A back end built with Express and MongoDB. Anyone can read the articles. Creating, editing or deleting one needs a valid token, checked by a middleware before the request reaches the controller.',
      'The repository includes a Postman collection that runs every request in order and saves the token and IDs along the way, so the whole API can be tested in one go.',
    ],
    highlights: [
      'Create, read, update and delete articles, and list them by author.',
      'Writing routes protected by a Bearer token middleware.',
      'Passwords hashed with bcrypt.',
      'Article and profile images uploaded with Multer.',
    ],
    flow: [
      { label: 'Request', detail: 'With a Bearer token' },
      { label: 'Auth middleware', detail: 'Checks the JWT' },
      { label: 'Multer', detail: 'Saves the image' },
      { label: 'Controller', detail: 'Runs the action' },
      { label: 'MongoDB', detail: 'Through Mongoose' },
    ],
    links: [repo('Blog-Express-Js')],
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Multer', 'Postman'],
  },
  {
    id: 'news-headlines',
    name: 'News Headlines',
    tagline:
      'A news reader that filters top stories by country and category, in English, French or Arabic.',
    context: 'Practice project',
    period: '2026',
    domain: 'frontend',
    featured: false,
    description: [
      'Built without a framework, to practise how requests work in the browser: every call to NewsAPI goes through `XMLHttpRequest` wrapped in a promise, with a timeout and clear error messages.',
      'Some countries have no top headlines for a category. In that case the app tries a wider search instead of showing an empty page.',
    ],
    highlights: [
      'English, French and Arabic, with right-to-left layout for Arabic.',
      'Skeleton cards while the news is loading.',
      'Load more articles with one click.',
    ],
    links: [repo('Ajax-Example')],
    stack: ['JavaScript', 'AJAX', 'Bootstrap', 'HTML5'],
  },
  {
    id: 'memory-game',
    name: 'Memory Blocks Game',
    tagline:
      'A memory game where you match pairs of country flags and try to beat your best time.',
    context: 'Practice project',
    period: '2026',
    domain: 'frontend',
    featured: false,
    description: [
      'Twenty cards, ten flags. The board is shown for a moment, then the cards turn over and the timer starts. The best time and the lowest number of wrong tries are saved in the browser with `localStorage`.',
    ],
    highlights: [
      'Timer with pause, restart and replay.',
      'Best time and best score kept between visits.',
      'Sounds for a match, a miss and a win.',
    ],
    media: [
      { type: 'image', src: '/projects/memory-game/playing.webp', alt: 'Memory game in progress with several flag pairs found', caption: 'A game in progress' },
      { type: 'image', src: '/projects/memory-game/preview.webp', alt: 'Memory game showing all the flags before the game starts', caption: 'The preview before the game' },
      { type: 'image', src: '/projects/memory-game/won.webp', alt: 'Memory game win message with time and wrong tries', caption: 'A new record' },
    ],
    links: [repo('Memory-Blocks-Game')],
    stack: ['JavaScript', 'HTML5', 'CSS'],
  },
  {
    id: 'angular-product-app',
    name: 'Angular Product App',
    tagline:
      'A small product catalogue built to practise the core ideas of Angular with a real API.',
    context: 'Practice project',
    period: '2026',
    domain: 'frontend',
    featured: false,
    description: [
      'The app loads its products from the FakeStore API and has a form to send a new one. It was a way to practise services, dependency injection, routing and the Angular HTTP client.',
    ],
    highlights: [
      'A typed service that handles all the calls to the API.',
      'Routes with parameters, and components that pass data to each other.',
    ],
    links: [repo('Angular-Prod-App')],
    stack: ['Angular', 'TypeScript', 'Sass', 'Bootstrap'],
  },
  {
    id: 'front-end-fundamentals',
    name: 'Front-End Fundamentals',
    tagline:
      'Four small apps in plain HTML, CSS and JavaScript: a jump game, tic-tac-toe, a to-do list and a Netflix page clone.',
    context: 'Learning projects',
    period: '2026',
    domain: 'frontend',
    featured: false,
    description: [
      'A collection of first projects, each one built to learn something specific: collisions and scoring in the jump game, turns and win checks in tic-tac-toe, page events in the to-do list, and layout in the Netflix clone.',
    ],
    highlights: [
      'Jump game that keeps your record.',
      'Tic-tac-toe with a score for both players and draws.',
    ],
    media: [
      { type: 'image', src: '/projects/front-end-fundamentals/jump-game.webp', alt: 'Jump game showing a new record of 214 points', caption: 'The jump game' },
    ],
    links: [repo('front-dev-fundamentals')],
    stack: ['HTML5', 'CSS', 'JavaScript'],
  },
]
