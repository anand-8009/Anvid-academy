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
import {
  validateCourseEnquiry,
  validateSchoolLead,
  type CourseEnquiryInput,
  type SchoolLeadInput,
} from './validation';

export interface EnquirySubmissionResult {
  id: string;
  emailDispatched: boolean;
}

interface ServerValidationResponse {
  ok: boolean;
  error?: string;
  emailDispatched?: boolean;
}

/**
 * Best-effort optional server notification for email dispatch (Resend).
 * Never blocks Firestore lead capture when deployed as a static SPA preview
 * where `/api/*` may return HTML or 404/405.
 */
async function notifyServerOptional(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return false;
    }

    const result = (await response.json()) as ServerValidationResponse;
    return Boolean(response.ok && result.ok && result.emailDispatched);
  } catch {
    return false;
  }
}

export async function submitSchoolLead(
  input: SchoolLeadInput,
  spamMeta: { honeypot: string; elapsedMs: number }
): Promise<EnquirySubmissionResult> {
  if (spamMeta.honeypot.trim().length > 0) {
    throw new Error('Invalid form submission detected.');
  }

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

  const validationErrors = validateSchoolLead(cleanPayload);
  const firstError = Object.values(validationErrors)[0];
  if (firstError) {
    throw new Error(firstError);
  }

  // 1. Persist lead record directly to Firestore (enforced by hardened firestore.rules)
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
    try {
      handleFirestoreError(error, OperationType.CREATE, `${path}/${docRef.id}`);
    } catch {
      throw new Error(
        'We could not save your school enquiry right now. Please check your internet connection and try again, or message us directly on WhatsApp.'
      );
    }
  }

  // 2. Best-effort server-side email notification (non-blocking if static preview)
  const emailDispatched = await notifyServerOptional('/api/enquiries/school', {
    ...cleanPayload,
    website: spamMeta.honeypot,
    elapsedMs: spamMeta.elapsedMs,
  });

  return {
    id: docRef.id,
    emailDispatched,
  };
}

export async function submitCourseEnquiry(
  input: CourseEnquiryInput,
  spamMeta: { honeypot: string; elapsedMs: number }
): Promise<EnquirySubmissionResult> {
  if (spamMeta.honeypot.trim().length > 0) {
    throw new Error('Invalid form submission detected.');
  }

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

  const validationErrors = validateCourseEnquiry(cleanPayload);
  const firstError = Object.values(validationErrors)[0];
  if (firstError) {
    throw new Error(firstError);
  }

  // 1. Persist enquiry record directly to Firestore (enforced by hardened firestore.rules)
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
    try {
      handleFirestoreError(error, OperationType.CREATE, `${path}/${docRef.id}`);
    } catch {
      throw new Error(
        'We could not save your enquiry right now. Please check your internet connection and try again, or message us directly on WhatsApp.'
      );
    }
  }

  // 2. Best-effort server-side email notification (non-blocking if static preview)
  const emailDispatched = await notifyServerOptional('/api/enquiries/individual', {
    ...cleanPayload,
    website: spamMeta.honeypot,
    elapsedMs: spamMeta.elapsedMs,
  });

  return {
    id: docRef.id,
    emailDispatched,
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
