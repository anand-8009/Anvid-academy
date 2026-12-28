export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  slug: string;
  title: string;
  level: CourseLevel;
  shortDescription: string;
  fullDescription: string;
  idealLearnerProfile: string[];
  prerequisites: string[];
  modules: CourseModule[];
  learningOutcomes: string[];
  handsOnProjects: string[];
  duration: string;
  deliveryFormat: string;
  batchSize: string;
  batchSchedule: string;
  upcomingBatch: string;
  feesPlaceholder: string;
  faqs: CourseFaq[];
  published: boolean;
}

export interface ProjectExample {
  slug: string;
  title: string;
  category: string;
  audience: 'Schools & Students' | 'Offline AI Learners' | 'Both Programmes';
  isConceptualExample: true;
  problem: string;
  idea: string;
  toolsUsed: string[];
  whatLearnerCreates: string;
  skillsDemonstrated: string[];
  image?: string;
}

export type ArticleCategory =
  | 'AI for Beginners'
  | 'AI Tools and Tutorials'
  | 'AI for Students'
  | 'AI in Education'
  | 'AI for Productivity'
  | 'AI Projects'
  | 'Responsible AI'
  | 'AI Career Awareness';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  author: string;
  publishDate: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  sections: ArticleSection[];
  relatedSlugs: string[];
  recommendedCta: 'schools' | 'courses';
  published: boolean;
}

export type FaqCategory =
  | 'General Academy Questions'
  | 'School Partnership Questions'
  | 'Offline Courses'
  | 'Admission and Fees'
  | 'Learning Requirements'
  | 'Certificates and Projects'
  | 'Responsible AI and Student Safety';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  published: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  institution?: string;
  experience?: string;
  bio: string;
  focusAreas?: string[];
  photoUrl: string;
  isPlaceholder: boolean;
}

export type SchoolLeadStatus = 'new' | 'contacted' | 'meeting_scheduled' | 'archived';
export type CourseEnquiryStatus = 'new' | 'counselling_booked' | 'enrolled' | 'archived';
export type EnquiryType = 'course_admission' | 'counselling_call' | 'general_contact';

export interface SchoolLeadRecord {
  id: string;
  schoolName: string;
  contactPersonName: string;
  designation: string;
  email: string;
  phone: string;
  city: string;
  studentCount: string;
  preferredProgramme: string;
  message: string;
  sourcePage: string;
  status: SchoolLeadStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CourseEnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  learnerProfile: string;
  courseSlug: string;
  courseTitle: string;
  enquiryType: EnquiryType;
  message: string;
  sourcePage: string;
  status: CourseEnquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}
