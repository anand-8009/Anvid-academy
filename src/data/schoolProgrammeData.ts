export interface SchoolStageItem {
  stage: string;
  title: string;
  summary: string;
  points: string[];
}

export interface SampleWeekBlock {
  phase: string;
  focus: string;
  activities: string;
}

export interface StakeholderValue {
  title: string;
  points: string[];
}

export interface ImplementationStep {
  num: string;
  title: string;
  text: string;
}

export const FOUR_STAGES: SchoolStageItem[] = [
  {
    stage: 'Stage 01',
    title: 'Understand AI',
    summary: 'Learn what AI is, how it works, and where students already encounter it.',
    points: [
      'Plain-language introduction to machine patterns and prediction',
      'Understanding why AI tools sound confident even when inaccurate',
      'Recognizing AI inside search, media feeds, and daily apps',
    ],
  },
  {
    stage: 'Stage 02',
    title: 'Use AI',
    summary: 'Explore AI assistants, structured prompting, research, and study productivity.',
    points: [
      'Formulating clear, context-rich questions for deeper understanding',
      'Using AI as an active study guide rather than a homework shortcut',
      'Checking every output against school textbooks and trusted sources',
    ],
  },
  {
    stage: 'Stage 03',
    title: 'Create with AI',
    summary: 'Develop simple projects, websites, and prototypes in guided teams.',
    points: [
      'Identifying practical school or community challenges to solve',
      'Planning and building clean educational web prototypes or guides',
      'Documenting and presenting student work during a showcase session',
    ],
  },
  {
    stage: 'Stage 04',
    title: 'Use AI Responsibly',
    summary: 'Understand privacy, bias, misinformation, deepfakes, and safe boundaries.',
    points: [
      'Protecting personal student and family information online',
      'Spotting manipulated media, deepfakes, and misleading claims',
      'Practicing honest academic attribution and critical judgement',
    ],
  },
];

export const SAMPLE_12_WEEKS: SampleWeekBlock[] = [
  {
    phase: 'Weeks 1–3 · Foundation & Curiosity',
    focus: 'Understand AI',
    activities:
      'Interactive classroom analogies, distinguishing rules-based software from pattern-based AI, and spotting everyday AI systems.',
  },
  {
    phase: 'Weeks 4–6 · Guided Prompting & Study Habits',
    focus: 'Use AI',
    activities:
      'Hands-on prompt clarity exercises, comparing weak vs structured questions, and building textbook-verified revision notes.',
  },
  {
    phase: 'Weeks 7–9 · Responsible AI & Media Literacy',
    focus: 'Use AI Responsibly',
    activities:
      'Evaluating real vs synthetic images, discussing bias and data privacy, and classroom debate on ethical technology use.',
  },
  {
    phase: 'Weeks 10–12 · Mini Innovation Project & Showcase',
    focus: 'Create with AI',
    activities:
      'Small student teams design an educational guide, awareness campaign, or simple web prototype and present it to teachers and peers.',
  },
];

export const STAKEHOLDER_VALUES: StakeholderValue[] = [
  {
    title: 'For Principals & Management',
    points: [
      'A structured, credible way to introduce future-ready digital literacy without disrupting core academics',
      'Flexible formats—from introductory awareness workshops to term-long modules',
    ],
  },
  {
    title: 'For Teachers & Coordinators',
    points: [
      'Dedicated teacher orientation sessions covering classroom tools and academic integrity',
      'Practical classroom activity plans and clear project evaluation rubrics',
    ],
  },
  {
    title: 'For Parents',
    points: [
      'Parent awareness briefings explaining safe, constructive AI boundaries at home',
      'Reassurance that children learn critical thinking rather than shortcut copying',
    ],
  },
  {
    title: 'For Students (Classes 8–10+)',
    points: [
      'Plain-language understanding paired with hands-on creation and teamwork',
      'Confidence to use digital tools ethically and build tangible mini-projects',
    ],
  },
];

export const IMPLEMENTATION_STEPS: ImplementationStep[] = [
  {
    num: '01',
    title: 'Initial Academic Meeting',
    text: 'Meet with our team to discuss your target grades, timetable, and lab facilities.',
  },
  {
    num: '02',
    title: 'Tailored Programme Plan',
    text: 'Choose an introductory workshop, 12-week literacy track, or custom schedule.',
  },
  {
    num: '03',
    title: 'Teacher Briefing & Launch',
    text: 'Align with faculty coordinators and begin interactive student sessions.',
  },
  {
    num: '04',
    title: 'Student Project Showcase',
    text: 'Conclude with practical student demonstrations and clear learning reflections.',
  },
];

export const RESPONSIBLE_PRINCIPLES = [
  {
    title: 'Thinking before prompting',
    detail: 'Students draft their own outline first and use AI to critique clarity—never to submit unedited copy.',
  },
  {
    title: 'Verify against trusted sources',
    detail: 'Key facts, dates, and definitions are cross-checked against NCERT textbooks, class notes, and primary references.',
  },
  {
    title: 'Strict data & privacy hygiene',
    detail: 'No personal photos, contact details, or internal school records are entered into public AI tools.',
  },
  {
    title: 'No hype or empty promises',
    detail: 'Age-appropriate digital literacy focused on lasting judgment, clear questioning, and practical projects.',
  },
];
