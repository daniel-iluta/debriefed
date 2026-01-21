
export enum UserPlan {
  FREE = 'free',
  PAID = 'paid'
}

export interface Profile {
  id: string;
  email: string;
  plan: UserPlan;
  analysis_count: number;
  created_at: string;
}

export interface AnalysisResult {
  scores: {
    HOOK: number;
    STORYLINE: number;
    RETENTION: number;
    PACING: number;
    CLARITY: number;
    ENGAGEMENT_TRIGGERS: number;
    CALL_TO_ACTION: number;
  };
  feedback: {
    category: string;
    score: number;
    reason: string;
    viewer_psychology: string;
    actionable_fix: string;
    example: string;
  }[];
  summary: string;
}

export interface Analysis {
  id: string;
  video_id: string;
  user_id: string;
  results_json: AnalysisResult;
  quality_level: 'low' | 'high';
  created_at: string;
}

export interface Video {
  id: string;
  user_id: string;
  storage_path: string;
  duration?: number;
  created_at: string;
}
