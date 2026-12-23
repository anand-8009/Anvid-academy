import type { FaqCategory, FaqItem } from '../types/academy';
import { BRAND } from '../config/brand';

export const FAQ_CATEGORIES: FaqCategory[] = [
  'General Academy Questions',
  'School Partnership Questions',
  'Offline Courses',
  'Admission and Fees',
  'Learning Requirements',
  'Certificates and Projects',
  'Responsible AI and Student Safety',
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'gen-1',
    category: 'General Academy Questions',
    question: `What does ${BRAND.identity.name} do?`,
    answer: `${BRAND.identity.name} is a ${BRAND.identity.city}-based AI education initiative focused on practical AI literacy and hands-on skill building. We currently serve two distinct groups: schools through our structured School Partnership Programme, and individual learners through our in-person Offline AI Skills Training courses.`,
    published: true,
  },
  {
    id: 'gen-2',
    category: 'General Academy Questions',
    question: `Is ${BRAND.identity.name} affiliated with CBSE, NCERT, or any government board?`,
    answer:
      'No. We do not claim affiliation, accreditation, or official endorsement from CBSE, any state board, university, or government body. Our school workshops and offline courses are independent, practical skills programmes designed to complement regular academics.',
    published: true,
  },
  {
    id: 'sch-1',
    category: 'School Partnership Questions',
    question: 'Which classes is the School Partnership Programme designed for?',
    answer:
      'Our primary starting focus is Classes 8–10, where students benefit most from structured AI literacy, guided project creation, and digital safety. Programmes can be adapted for senior classes or tailored introductory workshops for other grades based on your school’s schedule.',
    published: true,
  },
  {
    id: 'sch-2',
    category: 'School Partnership Questions',
    question: 'Can the 12-week school programme be customized to our school timetable?',
    answer:
      'Yes. The 12-week structure shown on our School Partnership page is an illustrative model. We collaborate directly with principals and academic coordinators to adapt session frequency, workshop length, teacher orientation, and student project showcases to fit your academic calendar.',
    published: true,
  },
  {
    id: 'sch-3',
    category: 'School Partnership Questions',
    question: 'Do you also conduct teacher orientation or parent awareness sessions?',
    answer:
      'Yes. Alongside student classroom sessions, we offer dedicated teacher orientation modules and parent awareness briefings so educators and families understand both the opportunities and safe boundaries of AI tools.',
    published: true,
  },
  {
    id: 'crs-1',
    category: 'Offline Courses',
    question: 'Do I need coding or a technical degree to join the Offline AI Courses?',
    answer:
      'No. Our Beginner track (AI Foundations & Practical Literacy) is designed for college students, fresh graduates, and beginners from non-technical backgrounds. Concepts are explained in plain English and practiced step by step in class.',
    published: true,
  },
  {
    id: 'crs-2',
    category: 'Offline Courses',
    question: 'What is the difference between watching YouTube videos and joining an offline course?',
    answer:
      'Random videos often leave learners watching passively without building real habits. In-person sessions in Varanasi emphasize structured practice, live mentor feedback, peer discussion, and completing actual hands-on projects in the room.',
    published: true,
  },
  {
    id: 'adm-1',
    category: 'Admission and Fees',
    question: 'When do the next offline batches start and what are the fees?',
    answer:
      'Exact upcoming batch dates, timings, and course fees are configured per cohort and shared once finalized. You can submit an enquiry or request a counselling call on our Offline AI Courses or Contact page to receive verified updates as soon as schedules open.',
    published: true,
  },
  {
    id: 'adm-2',
    category: 'Admission and Fees',
    question: 'Do you offer job guarantees or guaranteed placements?',
    answer:
      'No. We believe in complete transparency and never make guaranteed job or income claims. Our goal is to help you build practical AI literacy, workflows, and demonstrable project work that strengthen your existing academic or career path.',
    published: true,
  },
  {
    id: 'req-1',
    category: 'Learning Requirements',
    question: 'What do learners need to bring for offline classes?',
    answer:
      'For individual offline courses, having a personal laptop helps you practice seamlessly during sessions and continue work at home. Specific hardware or classroom setup requirements for schools or individuals are confirmed during counselling or school discussions.',
    published: true,
  },
  {
    id: 'cert-1',
    category: 'Certificates and Projects',
    question: 'Do students receive a certificate or build projects?',
    answer:
      'Our philosophy prioritizes building practical projects over merely collecting certificates. Learners work on guided hands-on outputs—such as study workflows, no-code prototypes, or research briefs—and receive completion documentation from the academy reflecting their participation and project work.',
    published: true,
  },
  {
    id: 'safe-1',
    category: 'Responsible AI and Student Safety',
    question: 'How do you address cheating, privacy, and misinformation with school students?',
    answer:
      'Responsible AI is a core stage of every programme—not an afterthought. Students learn why copying AI outputs blindly harms learning, how to protect personal privacy, how to recognize deepfakes and bias, and how to verify claims against reliable sources.',
    published: true,
  },
];
