export interface User {
  id: string;
  email: string;
  name?: string;
  created_at?: string;
}

export interface AuthResponse {
  user: User;
  token?: string;
  access_token?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  name?: string;
}

export class AuthError extends Error {
  constructor(
    message: string,
    public statusCode: number = 400,
    public code?: string
  ) {
    super(message);
    this.name = 'AuthError';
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

export async function validateAuthToken(token: string): Promise<User | null> {
  try {
    const response = await fetch(`${buildBaseApiUrl('auth')}/me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return data.user || data; // Handle both {user: {...}} and direct user object responses
  } catch (error) {
    console.error('Token validation error:', error);
    return null;
  }
}