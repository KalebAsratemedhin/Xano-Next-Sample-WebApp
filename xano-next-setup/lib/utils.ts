import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildBaseApiUrl(groupName: string) {
  const baseUrl = process.env.XANO_API_URL;
  const envVarName = `XANO_${groupName.toUpperCase()}_API_GROUP_ID`;
  const groupId = process.env[envVarName];
  
  if (!baseUrl || !groupId) {
    throw new Error(`XANO_API_URL and ${envVarName} must be configured`);
  }
  
  return `${baseUrl}:${groupId}/${groupName}`;
}