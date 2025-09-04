export interface User {
  userId: string;
  farcasterId?: string;
  creditBalance: number;
}

export interface RemixJob {
  jobId: string;
  userId: string;
  originalContent: string;
  targetFormat: string;
  targetTone: string;
  outputContent?: string;
  cost: number;
  timestamp: number;
}

export type OutputFormat = 
  | 'farcaster-post'
  | 'twitter-thread'
  | 'linkedin-update'
  | 'blog-summary'
  | 'email-snippet';

export type ContentTone = 
  | 'casual'
  | 'professional'
  | 'technical'
  | 'witty'
  | 'persuasive'
  | 'friendly';

export interface RemixRequest {
  content: string;
  format: OutputFormat;
  tone: ContentTone;
  extractedSection?: string;
}
