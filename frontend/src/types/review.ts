import { DeclarationStatus } from './declaration';

export type ReviewDecision = 'under_review' | 'approve' | 'reject';

export interface ReviewActionPayload {
  decision: ReviewDecision;
  review_notes?: string;
}

export interface ReviewResponse {
  declaration_id: number;
  previous_status: DeclarationStatus;
  new_status: DeclarationStatus;
  reviewed_by: number;
  reviewed_at: string;
  review_notes?: string | null;
}
