import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Report } from '../types/report';

interface ReportState {
    reports: Report[];
    addReport: (report: Report) => void;
    updateReport: (id: string, updates: Partial<Report>) => void;
    getReportById: (id: string) => Report | undefined;
}

export const useReportStore = create<ReportState>()(
    persist(
        (set, get) => ({
            reports: [],
            addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
            updateReport: (id, updates) => set((state) => ({
                reports: state.reports.map((r) => (r.id === id ? { ...r, ...updates } : r))
            })),
            getReportById: (id) => get().reports.find((r) => r.id === id),
        }),
        {
            name: 'report-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
