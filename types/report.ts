export type ReportCategory = 'pothole' | 'streetlight' | 'flooding' | 'road_damage' | 'other';
export type ReportSeverity = 'low' | 'medium' | 'high';
export type ReportStatus = 'submitted' | 'in_progress' | 'resolved';

export interface Report {
    id: string;
    imageUri: string;
    latitude: number;
    longitude: number;
    category: ReportCategory;
    severity: ReportSeverity;
    description?: string;
    status: ReportStatus;
    createdAt: string;
}
