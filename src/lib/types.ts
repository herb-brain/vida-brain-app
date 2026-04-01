export interface Profile {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  tier: string; // e.g., "T1", "T2", "T3"
  role: string;
  created_at: string;
  updated_at: string;
}

export interface ContentPackage {
  id: string;
  title: string;
  description: string | null;
  content_type: string; // "article", "video", "social", etc.
  format: string; // "long-form", "short-form", "snippet", etc.
  platform_targets: string[]; // ["twitter", "instagram", etc.]
  pipeline_stage: string; // "draft", "review", "scheduled", "published"
  status: string; // "active", "archived", "rejected"
  created_by: string;
  created_at: string;
  updated_at: string;
  scheduled_at: string | null;
  published_at: string | null;
}

export interface PlatformPublication {
  id: string;
  content_package_id: string;
  platform: string; // "twitter", "instagram", "facebook", etc.
  platform_post_id: string | null;
  status: string; // "scheduled", "published", "failed"
  published_at: string | null;
  engagement_metrics: {
    likes?: number;
    comments?: number;
    shares?: number;
    views?: number;
  } | null;
  created_at: string;
  updated_at: string;
}

export interface AgentTask {
  id: string;
  agent_id: string;
  task_type: string; // "research", "content", "review", etc.
  status: string; // "pending", "in_progress", "completed", "failed"
  title: string;
  description: string | null;
  priority: number;
  assigned_at: string;
  due_at: string | null;
  completed_at: string | null;
  error_message: string | null;
  result: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface AgentHandoff {
  id: string;
  from_agent_id: string;
  to_agent_id: string;
  task_id: string | null;
  message: string;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

export interface AgentHeartbeat {
  id: string;
  agent_id: string;
  agent_name: string;
  status: string; // "online", "offline", "idle", "busy"
  tasks_completed: number;
  tasks_pending: number;
  last_activity: string;
  metrics: {
    uptime_percent?: number;
    avg_task_duration?: number;
    error_rate?: number;
  } | null;
  created_at: string;
  updated_at: string;
}

export interface PublishingSchedule {
  id: string;
  name: string;
  description: string | null;
  cadence: string; // "daily", "weekly", "custom"
  status: string; // "active", "paused", "archived"
  created_at: string;
  updated_at: string;
}

export interface ScheduleSlot {
  id: string;
  schedule_id: string;
  platform: string;
  day_of_week: number; // 0-6, sunday-saturday
  time_of_day: string; // HH:MM format
  slot_type: string; // "primary", "secondary", "filler"
  content_package_id: string | null;
  status: string; // "available", "reserved", "published"
  created_at: string;
  updated_at: string;
}

export interface SocialResponse {
  id: string;
  platform: string;
  platform_response_id: string;
  original_post_id: string;
  responder_handle: string;
  response_text: string;
  sentiment: string; // "positive", "neutral", "negative"
  requires_escalation: boolean;
  escalation_reason: string | null;
  status: string; // "pending", "responded", "resolved", "escalated"
  responded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface VoiceProfile {
  id: string;
  name: string;
  description: string | null;
  tone: string;
  vocabulary_style: string;
  content_guidelines: Record<string, unknown> | null;
  approved_terms: string[];
  flagged_terms: string[];
  status: string; // "active", "archived"
  created_at: string;
  updated_at: string;
}

export interface VoiceReview {
  id: string;
  voice_profile_id: string;
  reviewed_content_id: string;
  reviewer_id: string;
  score: number; // 0-100
  feedback: string | null;
  issues_found: string[];
  approved: boolean;
  created_at: string;
}

export interface ResearchEvidence {
  id: string;
  task_id: string;
  source: string;
  content: string;
  grade: string; // "A", "B", "C"
  relevance_score: number;
  created_at: string;
}

export interface ResearchVertical {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
}
