import { apiRequest } from './api';
import { ReviewActionPayload, ReviewResponse } from '../types/review';

export const reviewService = {
  submitReview: async (
    declarationId: number,
    payload: ReviewActionPayload
  ): Promise<ReviewResponse> => {
    return apiRequest<ReviewResponse>(
      `/reviews/declarations/${declarationId}`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  },
};
