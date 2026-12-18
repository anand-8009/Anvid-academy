import type { Course } from '../types/academy';

export const COURSES_DATA: Course[] = [
  {
    slug: 'ai-foundations-and-practical-literacy',
    title: 'AI Foundations & Practical Literacy',
    level: 'Beginner',
    shortDescription:
      'Build real confidence with AI from scratch. Designed for students, beginners, and non-technical learners who want clear understanding and daily practical capability.',
    fullDescription:
      'An in-person, hands-on starter programme in Varanasi that removes technical jargon and helps beginners understand how modern AI systems work, how to write clear prompts, how to verify information critically, and how to use AI tools ethically for study and everyday work.',
    idealLearnerProfile: [
      'Undergraduate and postgraduate college students from any stream (Arts, Commerce, Science, Engineering)',
      'Fresh graduates preparing for modern workplace workflows',
      'Complete beginners with zero coding background',
      'Curious learners who want structured, guided classroom practice rather than random online videos',
    ],
    prerequisites: [
      'Basic familiarity with using a laptop and web browser',
      'No programming, mathematics, or prior AI experience required',
    ],
    modules: [
      {
        title: '01. Understanding AI in Simple Language',
        topics: [
          'What AI actually is (and what it is not) using real-world analogies',
          'How language models predict patterns, why errors happen, and what hallucinations are',
          'Spotting strengths and limits of everyday AI tools',
        ],
      },
      {
        title: '02. Prompt Design & Clear Communication',
        topics: [
          'Structuring context, constraints, examples, and output formats',
          'Iterating on responses instead of accepting first drafts blindly',
          'Using AI for structured note-taking, concept breakdowns, and study planning',
        ],
      },
      {
        title: '03. Practical Research, Writing & Productivity',
        topics: [
          'Summarizing dense documents and verifying sources manually',
          'Organizing study notes, presentations, and structured spreadsheets',
          'Creative drafting and visual ideation with human editorial control',
        ],
      },
      {
        title: '04. Responsible & Critical AI Use',
        topics: [
          'Data privacy hygiene: what never to paste into public AI tools',
          'Identifying bias, misinformation, and synthetic media / deepfakes',
          'Developing personal verification checklists before trusting AI outputs',
        ],
      },
    ],
    learningOutcomes: [
      'Explain core AI concepts clearly without relying on buzzwords',
      'Write structured, repeatable prompts tailored to study and work tasks',
      'Audit AI responses for accuracy, missing context, and bias',
      'Complete two practical mini-projects demonstrated in class',
    ],
    handsOnProjects: [
      'Personal Study & Research Workflow Blueprint (conceptual workbook & prompt system)',
      'Verified Topic Explainer Portfolio using AI-assisted structuring and manual fact-checking',
    ],
    duration: '[Editable: e.g., 4–6 Weeks — Final Duration To Be Confirmed]',
    deliveryFormat: 'In-person classroom sessions in Varanasi with guided laptop practice',
    batchSize: '[Editable: Small cohort size to ensure individual mentor feedback]',
    batchSchedule: '[Editable: Weekday / Weekend batch timings to be announced]',
    upcomingBatch: '[Editable: Next Varanasi batch dates — Enquire for upcoming schedule]',
    feesPlaceholder: '[Editable: Course fee details shared during counselling / once published]',
    faqs: [
      {
        question: 'Do I need to know coding or technical subjects before joining?',
        answer:
          'No. This Beginner track is built specifically for non-technical learners and beginners. Concepts are explained in plain language and practiced step by step in class.',
      },
      {
        question: 'Will this course guarantee a job or placement?',
        answer:
          'No. We do not make job or income guarantees. Our focus is building practical understanding, hands-on capability, and project work you can genuinely demonstrate.',
      },
    ],
    published: true,
  },
  {
    slug: 'ai-builder-no-code-and-workflows',
    title: 'Building With AI: No-Code Prototypes & Workflows',
    level: 'Intermediate',
    shortDescription:
      'Move beyond basic chatting to build functional websites, structured data summaries, and repeatable multi-step workflows using practical AI and no-code tools.',
    fullDescription:
      'Designed for learners who already use basic AI assistants and want to step up to creating real digital deliverables—educational web prototypes, structured analysis sheets, creative campaigns, and simple multi-step automations.',
    idealLearnerProfile: [
      'College students wanting to build demonstrable practical projects',
      'Early-career professionals looking to streamline repetitive research and reporting tasks',
      'Entrepreneurs and creators who want to prototype web pages and workflows without writing full software from scratch',
    ],
    prerequisites: [
      'Basic comfort with everyday AI tools or completion of AI Foundations',
      'Ability to bring or use a laptop during in-person lab sessions',
    ],
    modules: [
      {
        title: '01. Problem Framing & Workflow Decomposition',
        topics: [
          'Breaking real tasks into inputs, decisions, and outputs',
          'Deciding when AI adds real value versus when a simple spreadsheet or template is better',
        ],
      },
      {
        title: '02. No-Code Website & Prototype Creation',
        topics: [
          'Planning structure, copy, and user journeys before generating layouts',
          'Building and refining clean interactive web prototypes using modern no-code builders',
          'Testing usability with peers and fixing unclear flows',
        ],
      },
      {
        title: '03. Data Organization & Automation Concepts',
        topics: [
          'Cleaning messy tabular data and exploring basic charts safely',
          'Understanding triggers, actions, and simple AI workflow chains',
          'Human-in-the-loop review steps to prevent silent automation mistakes',
        ],
      },
      {
        title: '04. Capstone Project Sprint & Review',
        topics: [
          'Scoping a practical local or personal problem',
          'Building, documenting, and presenting a working prototype in class',
        ],
      },
    ],
    learningOutcomes: [
      'Design and ship a working no-code website or digital prototype',
      'Build repeatable multi-step workflows with clear human verification checkpoints',
      'Turn raw notes or CSV tables into clear visual summaries',
      'Present a documented practical project explaining trade-offs and limitations',
    ],
    handsOnProjects: [
      'Functional Educational or Community Web Prototype',
      'Multi-Step Productivity or Data Summary Workflow with human review checks',
    ],
    duration: '[Editable: e.g., 6–8 Weeks — Final Duration To Be Confirmed]',
    deliveryFormat: 'In-person project lab in Varanasi with live mentor feedback',
    batchSize: '[Editable: Small cohort size for hands-on prototype reviews]',
    batchSchedule: '[Editable: Schedule options shared upon batch confirmation]',
    upcomingBatch: '[Editable: Upcoming batch dates — Register interest to be notified]',
    feesPlaceholder: '[Editable: Fee structure to be updated prior to batch opening]',
    faqs: [
      {
        question: 'Is this a software engineering or deep learning coding bootcamp?',
        answer:
          'No. This track focuses on practical no-code prototyping, structured AI workflows, and problem-solving—not training neural networks from scratch.',
      },
      {
        question: 'What kind of project will I finish with?',
        answer:
          'Learners build a working prototype—such as an informational website, study tool, or workflow template—along with documentation of how it works.',
      },
    ],
    published: true,
  },
  {
    slug: 'applied-ai-systems-and-agentic-workflows',
    title: 'Applied AI Systems, Agents & Capstone Studio',
    level: 'Advanced',
    shortDescription:
      'An applied studio track for experienced learners ready to design structured AI-assisted systems, evaluate outputs rigorously, and solve real community or business problems.',
    fullDescription:
      'An intensive, mentor-guided offline studio track focused on designing reliable AI-assisted solutions—combining structured knowledge organization, multi-step agent concepts, evaluation rubrics, and critical safety guardrails.',
    idealLearnerProfile: [
      'Learners who have already built basic AI projects or completed intermediate coursework',
      'Technical or analytical graduates and founders building structured workflows',
      'Educators or builders designing specialized learning or productivity tools',
    ],
    prerequisites: [
      'Solid working command of prompt structuring and digital prototyping',
      'Familiarity with structured data (tables/JSON concepts) is helpful',
    ],
    modules: [
      {
        title: '01. Understanding AI Workflows & Agent Concepts',
        topics: [
          'Difference between single prompts, structured chains, and tool-using agents',
          'Designing clear boundaries, fallbacks, and failure handling',
        ],
      },
      {
        title: '02. Knowledge Retrieval & Evaluation Design',
        topics: [
          'Grounding AI outputs in verified reference documents',
          'Building simple quality rubrics to test accuracy and consistency',
        ],
      },
      {
        title: '03. Applied Capstone Architecture & Ethics Audit',
        topics: [
          'Privacy, consent, and transparency checks for real-world users',
          'End-to-end documentation and live demo presentation',
        ],
      },
    ],
    learningOutcomes: [
      'Architect multi-step AI workflows with explicit reliability and privacy checks',
      'Evaluate tool outputs systematically rather than relying on guesswork',
      'Deliver a documented capstone prototype reviewed by mentors and peers',
    ],
    handsOnProjects: [
      'Grounded Domain Assistant Prototype with evaluation checklist',
      'Community or Institutional Problem-Solving Capstone Blueprint',
    ],
    duration: '[Editable: Duration to be finalized per studio cohort]',
    deliveryFormat: 'In-person studio & peer review sessions in Varanasi',
    batchSize: '[Editable: Limited seat studio format]',
    batchSchedule: '[Editable: Announced ahead of cohort launch]',
    upcomingBatch: '[Editable: Expression of interest open — Dates to be confirmed]',
    feesPlaceholder: '[Editable: Fees shared directly once cohort opens]',
    faqs: [
      {
        question: 'Can a complete beginner join the Advanced studio directly?',
        answer:
          'We recommend starting with AI Foundations or Building With AI first so you are comfortable with core concepts and structured workflows before joining the capstone studio.',
      },
    ],
    published: true,
  },
];
