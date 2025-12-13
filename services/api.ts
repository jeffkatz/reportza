import { Report } from '../types/report';

const MOCK_REPORTS: Report[] = [
    {
        id: '1',
        imageUri: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=2000&auto=format&fit=crop',
        latitude: -33.9249,
        longitude: 18.4241,
        category: 'pothole',
        severity: 'high',
        description: 'Large pothole on the main road',
        status: 'submitted',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        imageUri: 'https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c?q=80&w=2000&auto=format&fit=crop',
        latitude: -33.9260,
        longitude: 18.4250,
        category: 'street_light' as any,
        severity: 'medium',
        description: 'Street light flickering',
        status: 'in_progress',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: '3',
        imageUri: 'https://images.unsplash.com/photo-1585822765275-6e4b4d667b99?q=80&w=2000&auto=format&fit=crop',
        latitude: -33.9230,
        longitude: 18.4230,
        category: 'flooding',
        severity: 'low',
        status: 'resolved',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
];

export const fetchNearbyReports = async (lat: number, long: number): Promise<Report[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return MOCK_REPORTS;
};

export const fetchReportById = async (id: string): Promise<Report | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_REPORTS.find((r) => r.id === id);
};
