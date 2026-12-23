import type { Article } from '../types/academy';
import { ACADEMY_CONFIG } from './academyConfig';

export const ARTICLE_CATEGORIES = [
  'AI for Beginners',
  'AI Tools and Tutorials',
  'AI for Students',
  'AI in Education',
  'AI for Productivity',
  'AI Projects',
  'Responsible AI',
  'AI Career Awareness',
] as const;

export const ARTICLES_DATA: Article[] = [
  {
    slug: 'how-artificial-intelligence-actually-works-plain-english',
    title: 'How Artificial Intelligence Actually Works: A Plain-English Guide',
    description:
      'Skip the sci-fi myths and technical jargon. Understand how modern AI learns from patterns, why it sometimes makes confident mistakes, and how humans stay in control.',
    category: 'AI for Beginners',
    author: `${ACADEMY_CONFIG.name} Editorial Desk`,
    publishDate: 'December 2026',
    readTime: '5 min read',
    coverImage: ACADEMY_CONFIG.assets.resourcesHub,
    coverAlt: 'Study desk with tablet showing a structured knowledge map and notebook',
    sections: [
      {
        id: 'patterns-not-magic',
        heading: 'Patterns, not magic',
        paragraphs: [
          'When people hear "artificial intelligence," they often picture a thinking machine with human intentions. In reality, modern AI systems are pattern-recognition software trained on vast collections of text, images, or numbers.',
          'Think of it like reading thousands of recipes before predicting what ingredient usually comes next. The system does not "understand" taste the way a cook does—it calculates which answer fits the pattern best.',
        ],
      },
      {
        id: 'why-mistakes-happen',
        heading: 'Why AI sometimes sounds confident even when wrong',
        paragraphs: [
          'Because language tools predict plausible-sounding words rather than checking an authoritative database of facts, they can occasionally invent dates, citations, or statistics. In AI terminology, this is called a hallucination.',
          'Learning AI well means knowing when a tool is helpful for brainstorming or structuring—and when you must verify every fact independently.',
        ],
      },
      {
        id: 'practical-starting-point',
        heading: 'Where beginners in Varanasi should start',
        paragraphs: [
          'Start with one everyday problem you already understand—like summarizing your own class notes, planning a study timetable, or organizing a project outline. When you already know the topic, you can immediately spot where AI helped and where it fell short.',
        ],
      },
    ],
    relatedSlugs: [
      'writing-clear-prompts-beyond-one-line-questions',
      'spotting-deepfakes-bias-and-misinformation-in-class',
    ],
    recommendedCta: 'courses',
    published: true,
  },
  {
    slug: 'why-schools-need-practical-ai-literacy-classes-8-to-10',
    title: 'Why Practical AI Literacy Matters for Classes 8 to 10',
    description:
      'Students already encounter AI in search engines, social feeds, and study apps. Here is how schools can teach structured, responsible understanding instead of banning or ignoring it.',
    category: 'AI in Education',
    author: `${ACADEMY_CONFIG.name} Curriculum Team`,
    publishDate: 'December 2026',
    readTime: '6 min read',
    coverImage: ACADEMY_CONFIG.assets.schoolClassroom,
    coverAlt: 'High school students collaborating with tablets and an educator in a bright classroom',
    sections: [
      {
        id: 'already-in-students-hands',
        heading: 'Students are already meeting AI outside school',
        paragraphs: [
          'Even when classrooms do not discuss AI, teenagers encounter automated recommendations, voice assistants, and answer-generating apps every day. Without guidance, students either treat AI like a shortcut for copying homework or misunderstand what is real online.',
        ],
      },
      {
        id: 'four-stage-school-framework',
        heading: 'A structured 4-stage approach for schools',
        paragraphs: [
          'Effective school AI education does not require advanced coding in Class 8. It starts with four clear steps: Understand how AI works, Use AI tools thoughtfully for learning, Create simple guided projects, and Practice Responsible AI around privacy and misinformation.',
        ],
      },
      {
        id: 'teachers-and-parents-together',
        heading: 'Supporting teachers and keeping parents informed',
        paragraphs: [
          'When schools introduce AI alongside teacher orientation and parent awareness conversations, technology stops feeling disruptive and becomes a structured learning skill.',
        ],
      },
    ],
    relatedSlugs: [
      'spotting-deepfakes-bias-and-misinformation-in-class',
      'building-a-verified-study-assistant-workflow',
    ],
    recommendedCta: 'schools',
    published: true,
  },
  {
    slug: 'writing-clear-prompts-beyond-one-line-questions',
    title: 'Writing Clear Prompts: Moving Beyond One-Line Questions',
    description:
      'A practical four-part framework—Context, Role, Task, and Constraints—that helps students and professionals get clear, useful results from AI assistants.',
    category: 'AI Tools and Tutorials',
    author: `${ACADEMY_CONFIG.name} Editorial Desk`,
    publishDate: 'December 2026',
    readTime: '4 min read',
    coverImage: ACADEMY_CONFIG.assets.offlineLab,
    coverAlt: 'Learners working at wooden desks on laptops in an offline workshop room',
    sections: [
      {
        id: 'why-vague-prompts-fail',
        heading: 'Why vague prompts produce generic answers',
        paragraphs: [
          'If you ask an assistant "Explain photosynthesis," you get a generic encyclopedia summary. If you explain who the explanation is for, what depth you need, and how you want it formatted, the response becomes far more useful.',
        ],
      },
      {
        id: 'four-part-structure',
        heading: 'The 4-part clarity checklist',
        paragraphs: [
          'First, give context: state your goal and audience. Second, define the exact task and tone. Third, add clear boundaries—such as word count, plain language, or "tell me what you are unsure about." Fourth, review and refine in follow-up turns.',
        ],
      },
    ],
    relatedSlugs: [
      'how-artificial-intelligence-actually-works-plain-english',
      'using-ai-for-daily-productivity-without-losing-focus',
    ],
    recommendedCta: 'courses',
    published: true,
  },
  {
    slug: 'building-a-verified-study-assistant-workflow',
    title: 'How College Students Can Use AI as a Study Partner—Not a Crutch',
    description:
      'Learn how to turn AI into an active recall tutor that quizzes you, clarifies difficult concepts, and keeps your original thinking sharp.',
    category: 'AI for Students',
    author: `${ACADEMY_CONFIG.name} Editorial Desk`,
    publishDate: 'December 2026',
    readTime: '5 min read',
    coverImage: ACADEMY_CONFIG.assets.heroStudio,
    coverAlt: 'College students discussing study charts and prototypes around a shared desk',
    sections: [
      {
        id: 'active-recall-over-copying',
        heading: 'Active recall beats passive copying',
        paragraphs: [
          'Asking AI to write an assignment for you leaves you unprepared in exams and interviews. Instead, paste your own chapter outline and ask the tool to generate 5 conceptual questions or spot gaps in your explanation.',
        ],
      },
      {
        id: 'verify-against-textbooks',
        heading: 'Always cross-check against primary materials',
        paragraphs: [
          'Keep your textbook, syllabus, or primary notes open beside you. Treat AI explanations like a study peer—helpful for brainstorming examples, never an unquestioned authority.',
        ],
      },
    ],
    relatedSlugs: [
      'how-artificial-intelligence-actually-works-plain-english',
      'five-practical-ai-projects-non-coders-can-build',
    ],
    recommendedCta: 'courses',
    published: true,
  },
  {
    slug: 'using-ai-for-daily-productivity-without-losing-focus',
    title: 'AI for Everyday Productivity: Practical Workflows That Save Real Time',
    description:
      'From organizing messy meeting notes to drafting structured checklists, discover simple workflows that reduce busywork while keeping human judgement central.',
    category: 'AI for Productivity',
    author: `${ACADEMY_CONFIG.name} Editorial Desk`,
    publishDate: 'December 2026',
    readTime: '4 min read',
    coverImage: ACADEMY_CONFIG.assets.projectsShowcase,
    coverAlt: 'Overhead view of laptop workflow diagram and notebook sketches',
    sections: [
      {
        id: 'start-with-repetitive-friction',
        heading: 'Start with tasks you already do every week',
        paragraphs: [
          'Real productivity gains rarely come from chasing dozens of new apps each week. Pick two recurring tasks—such as turning voice notes into structured action items or organizing research notes—and build a repeatable template.',
        ],
      },
      {
        id: 'keep-private-data-out',
        heading: 'Protect sensitive personal and client information',
        paragraphs: [
          'Never paste personal phone numbers, financial records, student Aadhaar details, or confidential documents into public consumer AI tools. Anonymize examples before drafting.',
        ],
      },
    ],
    relatedSlugs: [
      'writing-clear-prompts-beyond-one-line-questions',
      'spotting-deepfakes-bias-and-misinformation-in-class',
    ],
    recommendedCta: 'courses',
    published: true,
  },
  {
    slug: 'five-practical-ai-projects-non-coders-can-build',
    title: 'Five Practical AI Projects Beginners Can Build Without Coding',
    description:
      'You do not need a computer science degree to create useful digital prototypes. Explore five structured project ideas focused on real-world usefulness.',
    category: 'AI Projects',
    author: `${ACADEMY_CONFIG.name} Curriculum Team`,
    publishDate: 'December 2026',
    readTime: '5 min read',
    coverImage: ACADEMY_CONFIG.assets.projectsShowcase,
    coverAlt: 'Laptop displaying web prototype next to hand-drawn wireframe diagrams',
    sections: [
      {
        id: 'focus-on-solving-a-real-problem',
        heading: 'Start with a problem, not a tool',
        paragraphs: [
          'Strong beginner projects begin with a clear question: Who is this helping, and what becomes easier for them? Whether you build a local heritage guide page, a structured study planner, or a clean community resource hub, clarity matters more than complexity.',
        ],
      },
      {
        id: 'document-what-you-learned',
        heading: 'Document your process and limits',
        paragraphs: [
          'Every project you build becomes more valuable when you write down the problem statement, the steps you tested, what broke along the way, and how you fixed it.',
        ],
      },
    ],
    relatedSlugs: [
      'building-a-verified-study-assistant-workflow',
      'ai-skills-for-non-technical-graduates',
    ],
    recommendedCta: 'courses',
    published: true,
  },
  {
    slug: 'spotting-deepfakes-bias-and-misinformation-in-class',
    title: 'Responsible AI: Understanding Privacy, Bias, and Deepfakes',
    description:
      'Essential digital safety habits for students, parents, and educators—how synthetic media works and how to verify information calmly.',
    category: 'Responsible AI',
    author: `${ACADEMY_CONFIG.name} Curriculum Team`,
    publishDate: 'December 2026',
    readTime: '5 min read',
    coverImage: ACADEMY_CONFIG.assets.schoolClassroom,
    coverAlt: 'Students and teacher reviewing visual diagrams together in classroom',
    sections: [
      {
        id: 'critical-thinking-as-core-skill',
        heading: 'Critical thinking is the most important AI skill',
        paragraphs: [
          'As generated images, cloned voices, and automated summaries become easier to produce, critical verification becomes an everyday life skill. Teaching students to pause, check original sources, and question dramatic claims protects both individuals and communities.',
        ],
      },
      {
        id: 'privacy-and-consent-rules',
        heading: 'Three privacy habits for every learner',
        paragraphs: [
          'Never upload photos of classmates or private documents without consent, keep personal identifiers out of public prompts, and remember that AI outputs reflect patterns in training data—including historical biases.',
        ],
      },
    ],
    relatedSlugs: [
      'why-schools-need-practical-ai-literacy-classes-8-to-10',
      'how-artificial-intelligence-actually-works-plain-english',
    ],
    recommendedCta: 'schools',
    published: true,
  },
  {
    slug: 'ai-skills-for-non-technical-graduates',
    title: 'AI Career Awareness for Non-Technical Students and Graduates',
    description:
      'You do not have to become a machine learning researcher to benefit from AI literacy. Understand how practical skills apply across commerce, media, education, and operations.',
    category: 'AI Career Awareness',
    author: `${ACADEMY_CONFIG.name} Editorial Desk`,
    publishDate: 'December 2026',
    readTime: '5 min read',
    coverImage: ACADEMY_CONFIG.assets.aboutVaranasi,
    coverAlt: 'Contemporary educational center courtyard in Varanasi',
    sections: [
      {
        id: 'domain-plus-ai-literacy',
        heading: 'Combine your existing subject strengths with AI skills',
        paragraphs: [
          'Commerce graduates who can organize data cleanly, humanities students who can research and verify sources rigorously, and educators who can design clear learning activities all benefit when they pair domain judgement with practical AI fluency.',
        ],
      },
      {
        id: 'honest-expectations',
        heading: 'Skills create capability—avoid unrealistic promises',
        paragraphs: [
          'No short course guarantees an instant high-paying job on its own. Real growth comes from combining solid communication, subject fundamentals, practical project experience, and steady curiosity.',
        ],
      },
    ],
    relatedSlugs: [
      'five-practical-ai-projects-non-coders-can-build',
      'building-a-verified-study-assistant-workflow',
    ],
    recommendedCta: 'courses',
    published: true,
  },
];
