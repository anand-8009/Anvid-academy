import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type {
  CourseEnquiryRecord,
  CourseEnquiryStatus,
  SchoolLeadRecord,
  SchoolLeadStatus,
} from '../types/academy';
import type { CourseEnquiryInput, SchoolLeadInput } from './validation';

export interface EnquirySubmissionResult {
  id: string;
  emailDispatched: boolean;
}

interface ServerValidationResponse {
  ok: boolean;
  error?: string;
  emailDispatched?: boolean;
}

export async function submitSchoolLead(
  input: SchoolLeadInput,
  spamMeta: { honeypot: string; elapsedMs: number }
): Promise<EnquirySubmissionResult> {
  const cleanPayload = {
    schoolName: input.schoolName.trim().slice(0, 160),
    contactPersonName: input.contactPersonName.trim().slice(0, 100),
    designation: input.designation.trim().slice(0, 100),
    email: input.email.trim().slice(0, 150),
    phone: input.phone.trim().slice(0, 25),
    city: input.city.trim().slice(0, 80),
    studentCount: input.studentCount.trim().slice(0, 60),
    preferredProgramme: input.preferredProgramme.trim().slice(0, 120),
    message: input.message.trim().slice(0, 1500),
    sourcePage: input.sourcePage.trim().slice(0, 120) || '/schools',
  };

  // 1. Server-side validation, spam protection, rate limiting, and email dispatch
  const response = await fetch('/api/enquiries/school', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...cleanPayload,
      website: spamMeta.honeypot,
      elapsedMs: spamMeta.elapsedMs,
    }),
  });

  const rawText = await response.text();
  let result: ServerValidationResponse;
  try {
    result = JSON.parse(rawText) as ServerValidationResponse;
  } catch {
    throw new Error(
      'The server returned an unexpected response format. Please restart the dev server or try again.'
    );
  }

  if (!response.ok || !result.ok) {
    throw new Error(result.error || 'Could not validate your school enquiry. Please check your entries.');
  }

  // 2. Persist lead record to Firestore
  const path = 'school_leads';
  const docRef = doc(collection(db, path));
  try {
    await setDoc(docRef, {
      ...cleanPayload,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${path}/${docRef.id}`);
  }

  return {
    id: docRef.id,
    emailDispatched: Boolean(result.emailDispatched),
  };
}

export async function submitCourseEnquiry(
  input: CourseEnquiryInput,
  spamMeta: { honeypot: string; elapsedMs: number }
): Promise<EnquirySubmissionResult> {
  const cleanPayload = {
    fullName: input.fullName.trim().slice(0, 100),
    email: input.email.trim().slice(0, 150),
    phone: input.phone.trim().slice(0, 25),
    city: input.city.trim().slice(0, 80),
    learnerProfile: input.learnerProfile.trim().slice(0, 80),
    courseSlug: input.courseSlug.trim().slice(0, 100),
    courseTitle: input.courseTitle.trim().slice(0, 140),
    enquiryType: input.enquiryType,
    message: input.message.trim().slice(0, 1500),
    sourcePage: input.sourcePage.trim().slice(0, 120) || '/courses',
  };

  // 1. Server-side validation, spam protection, rate limiting, and email dispatch
  const response = await fetch('/api/enquiries/individual', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...cleanPayload,
      website: spamMeta.honeypot,
      elapsedMs: spamMeta.elapsedMs,
    }),
  });

  const rawText = await response.text();
  let result: ServerValidationResponse;
  try {
    result = JSON.parse(rawText) as ServerValidationResponse;
  } catch {
    throw new Error(
      'The server returned an unexpected response format. Please restart the dev server or try again.'
    );
  }

  if (!response.ok || !result.ok) {
    throw new Error(result.error || 'Could not validate your enquiry. Please check your entries.');
  }

  // 2. Persist enquiry record to Firestore
  const path = 'course_enquiries';
  const docRef = doc(collection(db, path));
  try {
    await setDoc(docRef, {
      ...cleanPayload,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${path}/${docRef.id}`);
  }

  return {
    id: docRef.id,
    emailDispatched: Boolean(result.emailDispatched),
  };
}

export async function fetchSchoolLeadsForAdmin(): Promise<SchoolLeadRecord[]> {
  const path = 'school_leads';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolLeadRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchCourseEnquiriesForAdmin(): Promise<CourseEnquiryRecord[]> {
  const path = 'course_enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CourseEnquiryRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateSchoolLeadStatus(id: string, status: SchoolLeadStatus): Promise<void> {
  const path = `school_leads/${id}`;
  try {
    await updateDoc(doc(db, 'school_leads', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateCourseEnquiryStatus(
  id: string,
  status: CourseEnquiryStatus
): Promise<void> {
  const path = `course_enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'course_enquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchPublishedOverrides<T>(collectionName: string): Promise<T[]> {
  try {
    const q = query(
      collection(db, collectionName),
      where('published', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as T);
  } catch {
    // Gracefully fall back to bundled static data if optional overrides are not yet populated
    return [];
  }
}
