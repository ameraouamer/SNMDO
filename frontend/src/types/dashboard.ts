export interface ServiceDashboardStats {
  total_submitted: number;
  pending_review: number;
  accepted: number;
  rejected: number;
  drafts: number;
  recent_declarations: Array<{
    id: number;
    code: string;
    disease_code: string;
    status: string;
    created_at: string;
    submitted_at?: string;
    review_notes?: string;
  }>;
}

export interface HygienistDashboardStats {
  pending_submitted: number;
  under_review: number;
  approved_total: number;
  rejected_total: number;
  disease_distribution: Array<{ disease_code: string; count: number }>;
  service_distribution: Array<{ service_name: string; count: number }>;
}

export interface DirectorDashboardStats {
  approved_declarations_total: number;
  declarations_this_month: number;
  active_reporting_services: number;
  reported_diseases_count: number;
  disease_distribution: Array<{ disease: string; count: number }>;
  recent_activity: Array<{
    id: number;
    code: string;
    disease_code: string;
    service_id: number;
    status: string;
    created_at: string;
  }>;
}

export interface AdminDashboardStats {
  system_health: {
    status: string;
    database: string;
    version: string;
  };
  total_users: number;
  active_users: number;
  registered_services: number;
  reported_cases: number;
  declarations_by_status: Record<string, number>;
}
