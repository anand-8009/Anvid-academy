import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { collection, doc, getDocs, limit, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { LogOut, RefreshCw, ShieldCheck } from 'lucide-react';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  fetchCourseEnquiriesForAdmin,
  fetchSchoolLeadsForAdmin,
  updateCourseEnquiryStatus,
  updateSchoolLeadStatus,
} from '../lib/enquiries';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { COURSES_DATA } from '../data/coursesData';
import { PROJECTS_DATA } from '../data/projectsData';
import { ARTICLES_DATA } from '../data/articlesData';
import { FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import type {
  CourseEnquiryRecord,
  CourseEnquiryStatus,
  SchoolLeadRecord,
  SchoolLeadStatus,
} from '../types/academy';

export function AdminPage() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'school_leads' | 'course_enquiries' | 'cms'>(
    'school_leads'
  );
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [schoolLeads, setSchoolLeads] = useState<SchoolLeadRecord[]>([]);
  const [courseEnquiries, setCourseEnquiries] = useState<CourseEnquiryRecord[]>([]);
  const [cmsStatus, setCmsStatus] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadEnquiries = useCallback(async () => {
    if (!authReady || !user) return;
    setLoadingData(true);
    setDataError(null);
    try {
      const [schools, individuals] = await Promise.all([
        fetchSchoolLeadsForAdmin(),
        fetchCourseEnquiriesForAdmin(),
      ]);
      setSchoolLeads(schools);
      setCourseEnquiries(individuals);
    } catch (error) {
      setDataError(
        error instanceof Error
          ? 'Access restricted or unable to read leads. Ensure you are signed in with the authorized academy email.'
          : 'Failed to load enquiries.'
      );
    } finally {
      setLoadingData(false);
    }
  }, [authReady, user]);

  useEffect(() => {
    if (authReady && user) {
      void loadEnquiries();
    }
  }, [authReady, user, loadEnquiries]);

  async function handleSignIn() {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to complete Google sign-in.'
      );
    }
  }

  async function handleSchoolStatusChange(id: string, status: SchoolLeadStatus) {
    try {
      await updateSchoolLeadStatus(id, status);
      setSchoolLeads((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (error) {
      setDataError(error instanceof Error ? error.message : 'Could not update lead status.');
    }
  }

  async function handleCourseStatusChange(id: string, status: CourseEnquiryStatus) {
    try {
      await updateCourseEnquiryStatus(id, status);
      setCourseEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch (error) {
      setDataError(error instanceof Error ? error.message : 'Could not update enquiry status.');
    }
  }

  async function handleSyncDefaultCatalogueToFirestore() {
    setCmsStatus('Syncing default catalogue entries to Firestore...');
    try {
      // Check existing docs first so we avoid redundant writes
      const existingSnap = await getDocs(query(collection(db, 'courses'), limit(20)));
      const existingIds = new Set(existingSnap.docs.map((d) => d.id));

      for (const course of COURSES_DATA) {
        if (!existingIds.has(course.slug)) {
          await setDoc(doc(db, 'courses', course.slug), {
            slug: course.slug,
            title: course.title,
            level: course.level,
            summary: course.shortDescription,
            duration: course.duration,
            format: course.deliveryFormat,
            batchSchedule: course.batchSchedule,
            feesPlaceholder: course.feesPlaceholder,
            published: course.published,
            updatedAt: serverTimestamp(),
          });
        }
      }

      for (const project of PROJECTS_DATA) {
        await setDoc(doc(db, 'projects', project.slug), {
          slug: project.slug,
          title: project.title,
          category: project.category,
          problem: project.problem,
          idea: project.idea,
          outcome: project.whatLearnerCreates,
          published: true,
          updatedAt: serverTimestamp(),
        });
      }

      for (const article of ARTICLES_DATA) {
        await setDoc(doc(db, 'articles', article.slug), {
          slug: article.slug,
          title: article.title,
          category: article.category,
          description: article.description,
          author: article.author,
          publishDate: article.publishDate,
          published: article.published,
          updatedAt: serverTimestamp(),
        });
      }

      for (const faq of FAQS_DATA) {
        await setDoc(doc(db, 'faqs', faq.id), {
          category: faq.category,
          question: faq.question,
          answer: faq.answer,
          published: faq.published,
          updatedAt: serverTimestamp(),
        });
      }

      setCmsStatus(
        `Synced ${COURSES_DATA.length} courses, ${PROJECTS_DATA.length} projects, ${ARTICLES_DATA.length} articles, and ${FAQS_DATA.length} FAQs to Firestore.`
      );
    } catch (error) {
      setCmsStatus(null);
      handleFirestoreError(error, OperationType.WRITE, 'courses');
    }
  }

  return (
    <>
      <SeoHead
        title="Academy Console"
        description={`Restricted administrative console for ${ACADEMY_CONFIG.name} enquiries and content.`}
        path="/admin"
        noIndex
      />

      <section className="py-12 lg:py-16 bg-brand-surface min-h-[75vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!authReady ? (
            <div className="bg-white border border-brand-border rounded-2xl p-8 text-sm text-brand-slate">
              Checking authentication state...
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto bg-white border border-brand-border rounded-2xl p-8 text-center">
              <ShieldCheck className="w-8 h-8 text-brand-primary mx-auto mb-3" aria-hidden="true" />
              <h1 className="text-2xl font-bold text-brand-navy mb-2">Academy Admin Console</h1>
              <p className="text-sm text-brand-slate mb-6 leading-relaxed">
                Sign in with the authorized academy Google account to review school partnership
                leads, individual course enquiries, and catalogue records.
              </p>
              {authError && (
                <p className="text-xs text-red-600 mb-4 bg-red-50 border border-red-200 p-2.5 rounded-lg">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="w-full px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors cursor-pointer"
              >
                Sign In With Google
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white border border-brand-border rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-brand-navy">
                    {ACADEMY_CONFIG.name} Console
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Signed in as {user.email}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={loadEnquiries}
                    disabled={loadingData}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-brand-border rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => signOut(auth)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-brand-border rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {dataError && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-800"
                >
                  {dataError}
                </div>
              )}

              {/* Tabs */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('school_leads')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
                    activeTab === 'school_leads'
                      ? 'bg-brand-navy text-white border-brand-navy'
                      : 'bg-white text-brand-slate border-brand-border'
                  }`}
                >
                  School Partnership Leads ({schoolLeads.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('course_enquiries')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
                    activeTab === 'course_enquiries'
                      ? 'bg-brand-navy text-white border-brand-navy'
                      : 'bg-white text-brand-slate border-brand-border'
                  }`}
                >
                  Individual Course Enquiries ({courseEnquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('cms')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
                    activeTab === 'cms'
                      ? 'bg-brand-navy text-white border-brand-navy'
                      : 'bg-white text-brand-slate border-brand-border'
                  }`}
                >
                  Content Structure Sync
                </button>
              </div>

              {activeTab === 'school_leads' && (
                <div className="space-y-4">
                  {schoolLeads.length === 0 ? (
                    <div className="bg-white border border-brand-border rounded-2xl p-8 text-sm text-brand-slate">
                      No school partnership enquiries recorded yet.
                    </div>
                  ) : (
                    schoolLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="bg-white border border-brand-border rounded-2xl p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5 text-sm">
                          <p className="text-xs text-slate-500">
                            <span>{lead.city}</span>
                            <span aria-hidden="true"> · </span>
                            <span>Source: {lead.sourcePage}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{lead.studentCount}</span>
                          </p>
                          <h2 className="text-lg font-bold text-brand-navy">{lead.schoolName}</h2>
                          <p className="text-slate-700">
                            <strong>{lead.contactPersonName}</strong> ({lead.designation}) ·{' '}
                            {lead.email} · {lead.phone}
                          </p>
                          <p className="text-xs font-medium text-brand-primary">
                            Interest: {lead.preferredProgramme}
                          </p>
                          {lead.message && (
                            <p className="text-sm text-brand-slate pt-1">{lead.message}</p>
                          )}
                        </div>

                        <div className="shrink-0">
                          <label htmlFor={`school-status-${lead.id}`} className="sr-only">
                            Status for {lead.schoolName}
                          </label>
                          <select
                            id={`school-status-${lead.id}`}
                            value={lead.status}
                            onChange={(e) =>
                              handleSchoolStatusChange(
                                lead.id,
                                e.target.value as SchoolLeadStatus
                              )
                            }
                            className="px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="meeting_scheduled">Meeting Scheduled</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'course_enquiries' && (
                <div className="space-y-4">
                  {courseEnquiries.length === 0 ? (
                    <div className="bg-white border border-brand-border rounded-2xl p-8 text-sm text-brand-slate">
                      No individual course enquiries recorded yet.
                    </div>
                  ) : (
                    courseEnquiries.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white border border-brand-border rounded-2xl p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5 text-sm">
                          <p className="text-xs text-slate-500">
                            <span>{item.learnerProfile}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{item.city}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{item.enquiryType}</span>
                            <span aria-hidden="true"> · </span>
                            <span>Source: {item.sourcePage}</span>
                          </p>
                          <h2 className="text-lg font-bold text-brand-navy">{item.fullName}</h2>
                          <p className="text-slate-700">
                            {item.email} · {item.phone}
                          </p>
                          <p className="text-xs font-medium text-brand-primary">
                            Track: {item.courseTitle}
                          </p>
                          {item.message && (
                            <p className="text-sm text-brand-slate pt-1">{item.message}</p>
                          )}
                        </div>

                        <div className="shrink-0">
                          <label htmlFor={`course-status-${item.id}`} className="sr-only">
                            Status for {item.fullName}
                          </label>
                          <select
                            id={`course-status-${item.id}`}
                            value={item.status}
                            onChange={(e) =>
                              handleCourseStatusChange(
                                item.id,
                                e.target.value as CourseEnquiryStatus
                              )
                            }
                            className="px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="new">New</option>
                            <option value="counselling_booked">Counselling Booked</option>
                            <option value="enrolled">Enrolled</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'cms' && (
                <div className="bg-white border border-brand-border rounded-2xl p-7 space-y-4">
                  <h2 className="text-lg font-bold text-brand-navy">
                    Firestore Catalogue Management
                  </h2>
                  <p className="text-sm text-brand-slate leading-relaxed max-w-2xl">
                    Courses, conceptual projects, articles, and FAQs are pre-configured in modular
                    data files (`src/data/*`) and backed by matching Firestore collections
                    (`/courses`, `/projects`, `/articles`, `/faqs`). Click below to seed or refresh
                    your Firestore collections with the current records so they can also be managed
                    from Firebase Console.
                  </p>
                  {cmsStatus && (
                    <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 p-3 rounded-lg">
                      {cmsStatus}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleSyncDefaultCatalogueToFirestore}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover cursor-pointer"
                  >
                    Sync Catalogue Entries to Firestore
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
