import type { ProjectExample } from '../types/academy';
import { ACADEMY_CONFIG } from './academyConfig';

export const PROJECTS_DATA: ProjectExample[] = [
  {
    slug: 'ai-powered-study-assistant',
    title: 'AI-Powered Study Assistant Blueprint',
    category: 'Study & Research',
    audience: 'Both Programmes',
    isConceptualExample: true,
    problem:
      'Students often struggle to revise dense textbook chapters or organize scattered class notes before exams without getting overwhelmed.',
    idea:
      'Design a structured study assistant workflow that breaks a syllabus chapter into plain-English summaries, self-test questions, and revision checklists—always verified against the original textbook.',
    toolsUsed: ['Structured Prompt Frameworks', 'Document Summarization Tools', 'Self-Test Rubrics'],
    whatLearnerCreates:
      'A personal chapter-by-chapter study guide, a tested prompt library for concept explanations, and an error-checking log showing where AI made mistakes that the learner corrected.',
    skillsDemonstrated: [
      'Breaking complex topics into clear questions',
      'Fact-checking AI outputs against source material',
      'Organized study planning',
    ],
    image: ACADEMY_CONFIG.assets.resourcesHub,
  },
  {
    slug: 'educational-website-prototype',
    title: 'Educational Website Prototype',
    category: 'No-Code Creation',
    audience: 'Both Programmes',
    isConceptualExample: true,
    problem:
      'Local clubs, school science fairs, and student initiatives often lack a clear, mobile-friendly webpage to share schedules, guides, or project explanations.',
    idea:
      'Plan, structure, and build a clean multi-section educational website prototype using AI-assisted layout planning and no-code publishing tools.',
    toolsUsed: ['Wireframing Sketches', 'AI Copy & Structure Assistants', 'No-Code Web Builders'],
    whatLearnerCreates:
      'A live, clickable web prototype featuring clear navigation, original edited copy, visual layout structure, and an interactive feedback form.',
    skillsDemonstrated: [
      'Information architecture & clarity',
      'Iterative design and editing',
      'Digital publishing basics',
    ],
    image: ACADEMY_CONFIG.assets.projectsShowcase,
  },
  {
    slug: 'ai-assisted-research-project',
    title: 'AI-Assisted Research Brief',
    category: 'Critical Thinking',
    audience: 'Offline AI Learners',
    isConceptualExample: true,
    problem:
      'Preparing a structured research brief on local civic, environmental, or business topics takes days of sorting through reports and articles.',
    idea:
      'Use AI tools to map research questions, compare multiple viewpoints, and organize citations—while keeping human judgement responsible for verifying every statistic and source.',
    toolsUsed: ['Research Mapping Prompts', 'Citation Verification Logs', 'Document Outliners'],
    whatLearnerCreates:
      'A 5-page verified research brief with an explicit "Source Verification Table" distinguishing confirmed facts from unverified claims.',
    skillsDemonstrated: [
      'Source evaluation & media literacy',
      'Synthesizing multi-source arguments',
      'Spotting hallucinations and bias',
    ],
    image: ACADEMY_CONFIG.assets.courseFoundations,
  },
  {
    slug: 'data-visualisation-project',
    title: 'Practical Data Visualisation Story',
    category: 'Data & Analysis',
    audience: 'Offline AI Learners',
    isConceptualExample: true,
    problem:
      'Raw spreadsheets and public survey tables are hard for non-technical readers to interpret quickly.',
    idea:
      'Clean a sample public dataset, explore patterns with AI-assisted spreadsheet formulas, and turn findings into clear, honest charts.',
    toolsUsed: ['Spreadsheets', 'AI Formula & Cleaning Assistants', 'Chart Design Principles'],
    whatLearnerCreates:
      'A clean dashboard or visual report with 3–4 readable charts, plain-English takeaways, and notes on data limitations.',
    skillsDemonstrated: [
      'Data cleaning & hygiene',
      'Reading trends without misleading scales',
      'Clear visual storytelling',
    ],
    image: ACADEMY_CONFIG.assets.offlineLab,
  },
  {
    slug: 'creative-ai-campaign',
    title: 'Responsible Creative Awareness Campaign',
    category: 'Creative Communication',
    audience: 'Schools & Students',
    isConceptualExample: true,
    problem:
      'Communicating an important school or social theme—such as water conservation or digital safety—requires clear storytelling across posters and short explainers.',
    idea:
      'Develop a cohesive awareness campaign combining human-written core messages, AI-assisted brainstorming, visual storyboards, and responsible attribution.',
    toolsUsed: ['Creative Brainstorming Prompts', 'Storyboard Templates', 'Visual Design Tools'],
    whatLearnerCreates:
      'A campaign kit with a 3-poster concept series, clear audience messaging, and a reflection note on originality and attribution.',
    skillsDemonstrated: [
      'Audience-first communication',
      'Editorial judgement over raw AI outputs',
      'Ethical creative practices',
    ],
    image: ACADEMY_CONFIG.assets.projectCreative,
  },
  {
    slug: 'simple-automation-workflow',
    title: 'Simple Task Automation Workflow',
    category: 'Workflows & Productivity',
    audience: 'Offline AI Learners',
    isConceptualExample: true,
    problem:
      'Small teams and student coordinators spend repetitive hours sorting enquiry notes, summarizing meeting takeaways, and drafting follow-up reminders.',
    idea:
      'Design a simple, transparent workflow that converts raw meeting notes into structured action items and draft summaries ready for human approval.',
    toolsUsed: ['Workflow Mapping', 'Structured Output Templates', 'No-Code Automation Concepts'],
    whatLearnerCreates:
      'A documented workflow diagram and tested input-to-output template with a mandatory human review step before sending anything externally.',
    skillsDemonstrated: [
      'Process mapping',
      'Structured prompt engineering',
      'Human-in-the-loop safety design',
    ],
    image: ACADEMY_CONFIG.assets.heroStudio,
  },
  {
    slug: 'community-problem-solving-prototype',
    title: 'Varanasi Community Problem-Solving Prototype',
    category: 'Real-World Application',
    audience: 'Both Programmes',
    isConceptualExample: true,
    problem:
      'Everyday local challenges—like helping visitors navigate local heritage walks, organizing school book drives, or guiding new college students—often lack clear, accessible digital guides.',
    idea:
      'Work in small teams to interview potential users, define a realistic local challenge, and create a simple AI-assisted informational prototype.',
    toolsUsed: ['Problem Discovery Interviews', 'No-Code Prototypes', 'Responsible AI Checklists'],
    whatLearnerCreates:
      'A working concept prototype, a user-flow map, and a short presentation explaining who it helps and what risks were considered.',
    skillsDemonstrated: [
      'Empathy & local problem framing',
      'Collaborative prototyping',
      'Clear public presentation',
    ],
    image: ACADEMY_CONFIG.assets.aboutVaranasi,
  },
];
