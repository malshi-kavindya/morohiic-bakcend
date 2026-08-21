export type SourceType =
  | 'database'
  | 'warehouse'
  | 'datalake'
  | 'api'
  | 'application'
  | 'files'
  | 'pipeline';

export type SourceStatus = 'connected' | 'syncing' | 'error' | 'disconnected';

export interface DataSource {
  id: string;
  name: string;
  type: SourceType;
  status: SourceStatus;
  sources: number;
  lastSync: string;
  records: number;
  icon: string;
}

export type JobStatus = 'processing' | 'completed' | 'queued' | 'error' | 'warning';

export interface TransformationJob {
  id: string;
  name: string;
  pipeline: string;
  records: number;
  progress: number;
  status: JobStatus;
  started: string;
  successRate: number;
}

export type PipelineStatus = 'healthy' | 'processing' | 'warning' | 'failed' | 'queued';

export interface Pipeline {
  id: string;
  name: string;
  source: string;
  destination: string;
  status: PipelineStatus;
  records: number;
  lastRun: string;
  successRate: number;
  steps: PipelineStep[];
}

export interface PipelineStep {
  id: string;
  type: 'ingestion' | 'transformation' | 'filter' | 'mapping' | 'enrichment' | 'validation' | 'output';
  name: string;
  status: JobStatus;
}

export type StageStatus = 'completed' | 'processing' | 'queued' | 'error';

export interface TransformationStage {
  id: string;
  name: string;
  status: StageStatus;
  records: number;
  success: number;
  processingTime: string;
  rules?: number;
  started?: string;
  estimatedCompletion?: string;
}

export type NotificationCategory =
  | 'pipeline'
  | 'quality'
  | 'processing'
  | 'system'
  | 'source';

export type NotificationSeverity = 'info' | 'success' | 'warning' | 'error';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  severity: NotificationSeverity;
  timestamp: string;
  read: boolean;
  meta?: string;
}

export interface QualityMetric {
  label: string;
  value: number;
}

export interface QualityIssue {
  id: string;
  type: 'critical' | 'warning';
  dataset: string;
  field: string;
  description: string;
  count: number;
  detected: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
}
