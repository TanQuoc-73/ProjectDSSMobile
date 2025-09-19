export type UUID = string
export type JSON = Record<string, any>

export interface User {
  id: UUID
  email: string
  full_name?: string
  company?: string
  role?: string
  created_at: string
  updated_at: string
}

export interface AnalysisSession {
  id: UUID
  user_id: UUID
  project_name: string
  description?: string
  status: "draft" | "completed" | "archived"
  created_at: string
  updated_at: string
}

export interface ProjectRequirement {
  id: UUID
  session_id: UUID
  budget_range: "<200M" | "200-500M" | ">500M"
  budget_amount?: number
  timeline_months: number
  timeline_priority?: "flexible" | "strict"
  target_platform?: "android_priority" | "ios_priority" | "both_equal"
  target_market?: "vietnam" | "global" | "asia"
  expected_users?: number
  total_developers: number
  android_developers?: number
  ios_developers?: number
  flutter_developers?: number
  react_native_developers?: number
  cost_priority: number
  speed_priority: number
  quality_priority: number
  maintenance_priority: number
  created_at: string
  updated_at: string
}

export interface Platform {
  id: UUID
  name: string
  type: "native" | "cross_platform"
  base_cost_multiplier: number
  base_time_multiplier: number
  learning_curve: number
  maintenance_complexity: number
  market_share_vn?: number
  market_share_global?: number
  active: boolean
  created_at: string
}

export interface PlatformAnalysis {
  id: UUID
  session_id: UUID
  platform_id: UUID
  cost_score?: number
  time_score?: number
  feasibility_score?: number
  maintenance_score?: number
  market_fit_score?: number
  estimated_cost?: number
  estimated_months?: number
  risk_level?: "low" | "medium" | "high"
  total_score?: number
  created_at: string
}

export interface Recommendation {
  id: UUID
  session_id: UUID
  recommended_platform_id?: UUID
  confidence_level?: number
  primary_reason?: string
  pros?: string[]
  cons?: string[]
  alternatives?: string
  scenarios?: JSON
  created_at: string
}

export interface FeatureCategory {
  id: UUID
  name: string
  description?: string
  complexity_multiplier: number
  active: boolean
}

export interface SessionFeature {
  id: UUID
  session_id: UUID
  feature_category_id: UUID
  priority: number
  required: boolean
}

export interface GeneratedReport {
  id: UUID
  session_id: UUID
  report_type: "pdf" | "excel" | "summary"
  file_path?: string
  download_count: number
  created_at: string
}

export interface AuditLog {
  id: UUID
  session_id: UUID
  user_id: UUID
  action: "create" | "update" | "analyze" | "export"
  old_values?: JSON
  new_values?: JSON
  created_at: string
}

export interface AhpCriteria {
  id: UUID
  name: string
  code: string
  parent_id?: UUID
  level: 1 | 2
  description?: string
  active: boolean
  created_at: string
}

export interface AhpPairwiseComparison {
  id: UUID
  session_id: UUID
  criteria_level: 1 | 2
  parent_criteria_id?: UUID
  criteria_i_id: UUID
  criteria_j_id: UUID
  comparison_value: number
  created_at: string
}

export interface AhpAlternativeEvaluation {
  id: UUID
  session_id: UUID
  criteria_id: UUID
  alternative_i_id: UUID
  alternative_j_id: UUID
  comparison_value: number
  created_at: string
}

export interface AhpResult {
  id: UUID
  session_id: UUID
  criteria_weights: JSON
  alternative_scores: JSON
  final_scores: JSON
  consistency_ratios: JSON
  calculation_method: string
  created_at: string
}
