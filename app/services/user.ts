import { v4 as uuidv4 } from 'uuid';
import { User, RemixJob } from '../types';

// Mock user storage - in production, this would be a database
const users = new Map<string, User>();
const remixJobs = new Map<string, RemixJob>();

export function createUser(farcasterId?: string): User {
  const user: User = {
    userId: uuidv4(),
    farcasterId,
    creditBalance: 25, // Start with 25 free credits
  };
  
  users.set(user.userId, user);
  return user;
}

export function getUser(userId: string): User | null {
  return users.get(userId) || null;
}

export function getUserByFarcasterId(farcasterId: string): User | null {
  for (const user of users.values()) {
    if (user.farcasterId === farcasterId) {
      return user;
    }
  }
  return null;
}

export function updateUserCredits(userId: string, amount: number): boolean {
  const user = users.get(userId);
  if (!user) return false;
  
  user.creditBalance += amount;
  if (user.creditBalance < 0) {
    user.creditBalance = 0;
  }
  
  return true;
}

export function createRemixJob(
  userId: string,
  originalContent: string,
  targetFormat: string,
  targetTone: string,
  outputContent?: string
): RemixJob {
  const job: RemixJob = {
    jobId: uuidv4(),
    userId,
    originalContent,
    targetFormat,
    targetTone,
    outputContent,
    cost: 1, // 1 credit per remix
    timestamp: Date.now(),
  };
  
  remixJobs.set(job.jobId, job);
  return job;
}

export function getRemixJob(jobId: string): RemixJob | null {
  return remixJobs.get(jobId) || null;
}

export function getUserRemixJobs(userId: string): RemixJob[] {
  return Array.from(remixJobs.values())
    .filter(job => job.userId === userId)
    .sort((a, b) => b.timestamp - a.timestamp);
}
