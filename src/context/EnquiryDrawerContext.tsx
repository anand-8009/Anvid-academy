import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { EnquiryType } from '../types/academy';

export type EnquiryDrawerTrack = 'individual' | 'school';

export interface OpenEnquiryDrawerOptions {
  track?: EnquiryDrawerTrack;
  courseSlug?: string;
  schoolProgramme?: string;
  enquiryType?: EnquiryType;
  learnerProfile?: string;
  defaultMessage?: string;
  sourcePage?: string;
}

interface EnquiryDrawerState {
  isOpen: boolean;
  track: EnquiryDrawerTrack;
  courseSlug?: string;
  schoolProgramme?: string;
  enquiryType: EnquiryType;
  learnerProfile?: string;
  defaultMessage?: string;
  sourcePage: string;
}

interface EnquiryDrawerContextValue {
  state: EnquiryDrawerState;
  openDrawer: (options?: OpenEnquiryDrawerOptions) => void;
  closeDrawer: () => void;
  setTrack: (track: EnquiryDrawerTrack) => void;
}

const DEFAULT_STATE: EnquiryDrawerState = {
  isOpen: false,
  track: 'individual',
  courseSlug: undefined,
  schoolProgramme: undefined,
  enquiryType: 'counselling_call',
  learnerProfile: undefined,
  defaultMessage: undefined,
  sourcePage: '/',
};

const EnquiryDrawerContext = createContext<EnquiryDrawerContextValue | null>(null);

export function EnquiryDrawerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EnquiryDrawerState>(DEFAULT_STATE);

  const openDrawer = useCallback((options?: OpenEnquiryDrawerOptions) => {
    const currentPath =
      typeof window !== 'undefined' ? window.location.pathname : '/';
    const inferredTrack: EnquiryDrawerTrack =
      options?.track ?? (currentPath.startsWith('/schools') ? 'school' : 'individual');

    setState({
      isOpen: true,
      track: inferredTrack,
      courseSlug: options?.courseSlug,
      schoolProgramme: options?.schoolProgramme,
      enquiryType: options?.enquiryType ?? 'counselling_call',
      learnerProfile: options?.learnerProfile,
      defaultMessage: options?.defaultMessage,
      sourcePage: options?.sourcePage ?? `${currentPath} (Quick Drawer)`,
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const setTrack = useCallback((track: EnquiryDrawerTrack) => {
    setState((prev) => ({ ...prev, track }));
  }, []);

  return (
    <EnquiryDrawerContext.Provider value={{ state, openDrawer, closeDrawer, setTrack }}>
      {children}
    </EnquiryDrawerContext.Provider>
  );
}

export function useEnquiryDrawer(): EnquiryDrawerContextValue {
  const ctx = useContext(EnquiryDrawerContext);
  if (!ctx) {
    throw new Error('useEnquiryDrawer must be used inside EnquiryDrawerProvider');
  }
  return ctx;
}
