import { Service, User } from './user';

export type DeclarationStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected';

export interface ClinicalData {
  age?: number | string;
  gender?: 'M' | 'F';
  onset_date?: string;
  hospitalized?: boolean;
  hospitalization_date?: string;
  symptoms?: string[];
  clinical_notes?: string;
}

export interface EpidemiologicalData {
  wilaya?: string;
  commune?: string;
  contact_with_case?: 'yes' | 'no' | 'unknown';
  suspected_source?: string;
  vaccinated?: 'yes' | 'no' | 'unknown';
  travel_history?: string;
}

export interface DeclarationHistory {
  id: number;
  declaration_id: number;
  changed_by: number;
  from_status?: DeclarationStatus | null;
  to_status: DeclarationStatus;
  notes?: string | null;
  created_at: string;
  user?: User;
}

export interface Declaration {
  id: number;
  declaration_code: string;
  service_id: number;
  created_by: number;
  disease_code: string;
  disease_name?: string | null;
  patient_identifier?: string | null;
  status: DeclarationStatus;
  clinical_data?: ClinicalData | null;
  epidemiological_data?: EpidemiologicalData | null;
  submitted_at?: string | null;
  reviewed_by?: number | null;
  reviewed_at?: string | null;
  review_notes?: string | null;
  created_at: string;
  updated_at: string;
  service?: Service | null;
  creator?: User | null;
  reviewer?: User | null;
  history?: DeclarationHistory[];
}

export interface DeclarationCreateInput {
  disease_code: string;
  disease_name?: string;
  patient_identifier?: string;
  service_id?: number;
  clinical_data?: ClinicalData;
  epidemiological_data?: EpidemiologicalData;
}
