// TypeScript interfaces matching backend job schemas

export type JobStatus = 
  | "DRAFT"
  | "REVIEWED"
  | "MODIFIED"
  | "APPROVED"
  | "FULFILLED";

export interface JobUpdate {
  order_number?: string;
  status?: JobStatus;
  locked?: boolean;
  assigned_to?: string | null;
}
