// Types matching backend schema for OrderFile

// FileType as const object to comply with erasableSyntaxOnly
export const FileType = {
  CLIENT_UPLOAD: 'client_upload',
  DESIGN_DRAFT: 'design_draft',
  FINAL: 'final',
} as const;

export type FileType = typeof FileType[keyof typeof FileType];

export interface OrderFileBase {
  job_id: string;
  uploaded_by: string;
  file_url: string;
  version_number: number;
  file_type: FileType;
  notes?: string;
}

export interface OrderFileRead extends OrderFileBase {
  id: string;
  created_at: string;
}

// Partial update type - all fields optional except what's being updated
export interface OrderFileUpdate {
  job_id?: string;
  uploaded_by?: string;
  file_url?: string;
  version_number?: number;
  file_type?: FileType;
  notes?: string;
}
