/**
 * Central list of student, parent, and learner feedback displayed in the
 * Student Feedback Carousel. Add, edit, or replace entries here as new
 * Varanasi cohorts complete their projects.
 */
export interface StudentTestimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  track: string;
  quote: string;
  outcome: string;
  rating: number;
}

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: 'aarav-tiwari',
    name: 'Aarav Tiwari',
    role: 'B.Com Final Year Student',
    location: 'Lanka, Varanasi',
    track: 'AI Builder: No-Code & Workflows',
    quote:
      'Coming from a commerce background, I used to think AI was only for coding students. Learning face-to-face from IITians and NITians changed that completely—every concept was explained in plain English, and by week four I had built my own working web prototype.',
    outcome: 'Built a live no-code portfolio & automated study notes workflow',
    rating: 5,
  },
  {
    id: 'ananya-srivastava',
    name: 'Ananya Srivastava',
    role: 'Class 10 Student',
    location: 'Sigra, Varanasi',
    track: 'AI Foundations & Practical Literacy',
    quote:
      'Earlier I only used AI to look up quick answers and never knew when it was making mistakes. At Anvid Academy I learned how to structure prompts, cross-check against my NCERT chapters, and create my own science revision quiz system.',
    outcome: 'Created a verified chapter-by-chapter exam revision companion',
    rating: 5,
  },
  {
    id: 'rohit-verma',
    name: 'Rohit Verma',
    role: 'Operations & Marketing Executive',
    location: 'Mahmoorganj, Varanasi',
    track: 'Applied AI Systems & Workflows',
    quote:
      'My daily office routine used to disappear into drafting client emails, Excel summaries, and weekly presentations. The hands-on workflows I built in class cut my reporting time in half while teaching me how to keep company data completely private.',
    outcome: 'Saves 6+ hours weekly on client reporting and slide decks',
    rating: 5,
  },
  {
    id: 'priya-pandey',
    name: 'Priya Pandey',
    role: 'BCA Student',
    location: 'Bhelupur, Varanasi',
    track: 'AI Builder: No-Code & Workflows',
    quote:
      'YouTube tutorials left me with scattered tips and zero finished projects. Sitting in a small studio batch where mentors review your laptop screen live gave me real confidence—I actually demonstrated two live AI tools during my internship interview.',
    outcome: 'Showcased 2 working AI prototypes in internship interviews',
    rating: 5,
  },
  {
    id: 'sunita-mishra',
    name: 'Sunita Mishra',
    role: 'Parent of Class 9 Student',
    location: 'Cantt, Varanasi',
    track: 'School AI Literacy Workshop',
    quote:
      'As a parent I was worried my son would become dependent on AI shortcuts for homework. Seeing how responsibly the mentors teach fact-checking, privacy, and independent thinking gave our whole family genuine peace of mind.',
    outcome: 'Healthier, textbook-verified study habits without copy-pasting',
    rating: 5,
  },
  {
    id: 'utkarsh-singh',
    name: 'Utkarsh Singh',
    role: 'Small Business Owner',
    location: 'Nadesar, Varanasi',
    track: 'Applied AI Systems & Workflows',
    quote:
      'I joined to stay relevant as every business shifts toward AI tools. Instead of complicated theory, we worked directly on real catalogues, customer responses, and content planning I could apply to my business the very next morning.',
    outcome: 'Streamlined customer follow-ups and social content planning',
    rating: 5,
  },
];
