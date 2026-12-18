// OWNER: DEV 1 — Job application model matching backend/data/applications.json.

export interface Application {
  id: number;
  jobId: number;
  userId: number;
  coverLetter: string;
  cvUrl: string;
  createdAt: string;
}

export interface ApplyJobPayload {
  coverLetter: string;
  cvUrl: string;
}
