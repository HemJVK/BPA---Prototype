
export enum TaskStatus {
  IDLE = 'idle',
  PENDING = 'pending',
  DRAFTING = 'drafting',
  AWAITING_APPROVAL = 'awaiting_approval',
  EXECUTING = 'executing',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
  ERROR = 'error',
}

export interface LogEntry {
  id: number;
  message: string;
  timestamp: string;
  status: 'info' | 'success' | 'warning' | 'error';
}

export interface EmailDraft {
  to: string;
  subject: string;
  body: string;
}
