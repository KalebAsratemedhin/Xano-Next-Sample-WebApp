export interface Job {
  id: string;
  created_at: string;
  title: string;
  description: string;
  salary: number;
  hirer_id: string;
}

export interface CreateJobData {
  title: string;
  description: string;
  salary: number;
  hirer_id: string;
}

export interface UpdateJobData extends Partial<CreateJobData> {}

export interface JobFilters {
  search?: string;
  min_salary?: number;
  max_salary?: number;
}

export class JobError extends Error {
  constructor(
    message: string,
    public statusCode: number = 400,
    public code?: string
  ) {
    super(message);
    this.name = 'JobError';
  }
}

// Generic function to build Xano API URLs for different groups
export function buildBaseApiUrl(groupName: string) {
  const baseUrl = process.env.XANO_API_URL;
  const envVarName = `XANO_${groupName.toUpperCase()}_API_GROUP_ID`;
  const groupId = process.env[envVarName];
  
  if (!baseUrl || !groupId) {
    throw new Error(`XANO_API_URL and ${envVarName} must be configured`);
  }
  
  return `${baseUrl}:${groupId}/${groupName}`;
}

// Helper function to format salary
export function formatSalary(salary: number): string {
  return `$${salary.toLocaleString()}`;
}

// Helper function to format date
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}