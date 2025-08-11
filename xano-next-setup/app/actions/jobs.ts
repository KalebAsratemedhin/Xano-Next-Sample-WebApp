'use server';

import { cookies } from 'next/headers';
import { JobError, CreateJobData, UpdateJobData, JobFilters, buildBaseApiUrl } from '@/lib/jobs';
import { getCurrentUser } from '@/app/actions/auth';
import { redirect } from 'next/navigation';

// Helper function to get auth token
async function getAuthToken(): Promise<string> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) {
    throw new JobError('Authentication required', 401);
  }
  return token;
}

// Get all jobs with optional filters
export async function getJobs(filters?: JobFilters) {
  try {
    const token = await getAuthToken();
    
    let url = buildBaseApiUrl('job');
    const params = new URLSearchParams();
    
    if (filters?.search) params.append('search', filters.search);
    if (filters?.min_salary) params.append('min_salary', filters.min_salary.toString());
    if (filters?.max_salary) params.append('max_salary', filters.max_salary.toString());
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new JobError('Failed to fetch jobs', response.status);
    }

    const data = await response.json();
    return data.jobs || data;
  } catch (error) {
    if (error instanceof JobError) {
      throw error;
    }
    throw new JobError('Failed to fetch jobs');
  }
}

// Get a single job by ID
export async function getJob(jobId: string) {
  try {
    const token = await getAuthToken();
    
    const response = await fetch(`${buildBaseApiUrl('job')}/${jobId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new JobError('Job not found', 404);
      }
      throw new JobError('Failed to fetch job', response.status);
    }

    const data = await response.json();
    return data.job || data;
  } catch (error) {
    if (error instanceof JobError) {
      throw error;
    }
    throw new JobError('Failed to fetch job');
  }
}

// Create a new job
export async function createJob(jobData: Omit<CreateJobData, 'hirer_id'>) {
  try {
    const token = await getAuthToken();
    
    // Get current user to set as hirer_id
    const currentUser = await getCurrentUser();
    console.log('Current user in createJob:', currentUser);
    
    if (!currentUser) {
      throw new JobError('Authentication required', 401);
    }
    
    if (!currentUser.id) {
      console.error('Current user missing ID:', currentUser);
      throw new JobError('User ID not found', 400);
    }
    
    // Add the current user's ID as hirer_id
    const jobDataWithHirer = {
      ...jobData,
      hirer_id: currentUser.id
    };
    
    console.log('Job data being sent:', jobDataWithHirer);
    
    const response = await fetch(buildBaseApiUrl('job'), {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobDataWithHirer),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new JobError(
        errorData.message || 'Failed to create job',
        response.status
      );
    }

    const data = await response.json();
    return data.job || data;
  } catch (error) {
    if (error instanceof JobError) {
      throw error;
    }
    throw new JobError('Failed to create job');
  }
}

// Update an existing job
export async function updateJob(jobId: string, jobData: UpdateJobData) {
  try {
    const token = await getAuthToken();
    
    const response = await fetch(`${buildBaseApiUrl('job')}/${jobId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new JobError(
        errorData.message || 'Failed to update job',
        response.status
      );
    }

    const data = await response.json();
    return data.job || data;
  } catch (error) {
    if (error instanceof JobError) {
      throw error;
    }
    throw new JobError('Failed to update job');
  }
}

// Delete a job
export async function deleteJob(jobId: string) {
  try {
    const token = await getAuthToken();
    
    const response = await fetch(`${buildBaseApiUrl('job')}/${jobId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new JobError('Failed to delete job', response.status);
    }

    return { success: true };
  } catch (error) {
    if (error instanceof JobError) {
      throw error;
    }
    throw new JobError('Failed to delete job');
  }
}

// Server action for deleting jobs (can be used in forms)
export async function deleteJobAction(formData: FormData) {
  'use server';
  
  try {
    const jobId = formData.get('jobId') as string;
    if (!jobId) {
      throw new Error('Job ID is required');
    }
    
    await deleteJob(jobId);
    // Redirect to jobs page after successful deletion
    redirect('/jobs');
  } catch (error) {
    console.error('Failed to delete job:', error);
    // You could redirect to an error page or re-throw the error
    throw error;
  }
}

// Get jobs posted by the current user
export async function getMyJobs() {
  try {
    const token = await getAuthToken();
    
    const response = await fetch(`${buildBaseApiUrl('job')}/my`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new JobError('Failed to fetch your jobs', response.status);
    }

    const data = await response.json();
    return data.jobs || data;
  } catch (error) {
    if (error instanceof JobError) {
      throw error;
    }
    throw new JobError('Failed to fetch your jobs');
  }
} 