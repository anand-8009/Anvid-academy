// Validation rules synchronized directly with firebase-blueprint.json & firestore.rules

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^[+0-9\s\-()]{7,25}$/;

export interface SchoolLeadInput {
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
}

export interface CourseEnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  learnerProfile: string;
  courseSlug: string;
  courseTitle: string;
  enquiryType: 'course_admission' | 'counselling_call' | 'general_contact';
  message: string;
  sourcePage: string;
}

export function validateSchoolLead(input: SchoolLeadInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (input.schoolName.trim().length < 2 || input.schoolName.trim().length > 160) {
    errors.schoolName = 'Please enter the school name (2–160 characters).';
  }
  if (input.contactPersonName.trim().length < 2 || input.contactPersonName.trim().length > 100) {
    errors.contactPersonName = 'Please enter a contact person name (2–100 characters).';
  }
  if (input.designation.trim().length < 2 || input.designation.trim().length > 100) {
    errors.designation = 'Please enter your designation (e.g., Principal, Director, Coordinator).';
  }
  if (
    !EMAIL_REGEX.test(input.email.trim()) ||
    input.email.trim().length < 5 ||
    input.email.trim().length > 150
  ) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid 7–25 character phone number.';
  }
  if (input.city.trim().length < 2 || input.city.trim().length > 80) {
    errors.city = 'Please enter the city (e.g., Varanasi).';
  }
  if (input.studentCount.trim().length < 1 || input.studentCount.trim().length > 60) {
    errors.studentCount = 'Please select or enter the approximate student count.';
  }
  if (input.preferredProgramme.trim().length < 2 || input.preferredProgramme.trim().length > 120) {
    errors.preferredProgramme = 'Please select a preferred programme.';
  }
  if (input.message.trim().length > 1500) {
    errors.message = 'Message must be 1500 characters or fewer.';
  }
  return errors;
}

export function validateCourseEnquiry(input: CourseEnquiryInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2 || input.fullName.trim().length > 100) {
    errors.fullName = 'Please enter your full name (2–100 characters).';
  }
  if (
    !EMAIL_REGEX.test(input.email.trim()) ||
    input.email.trim().length < 5 ||
    input.email.trim().length > 150
  ) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid 7–25 character phone or WhatsApp number.';
  }
  if (input.city.trim().length < 2 || input.city.trim().length > 80) {
    errors.city = 'Please enter your city (e.g., Varanasi).';
  }
  if (input.learnerProfile.trim().length < 2 || input.learnerProfile.trim().length > 80) {
    errors.learnerProfile = 'Please select your current background.';
  }
  if (input.courseSlug.trim().length < 1 || input.courseSlug.trim().length > 100) {
    errors.courseSlug = 'Please choose a course or enquiry focus.';
  }
  if (input.message.trim().length > 1500) {
    errors.message = 'Message must be 1500 characters or fewer.';
  }
  return errors;
}
