import { prisma } from '../../db/prisma.js';
import crypto from 'crypto';
import { env } from '../../config/env.js'
// ...existing code...
export async function register(email: string, password: string) {
  // ...existing code...
  const { accessToken, refreshToken } = await issueTokens(user.id);
  return { user, accessToken, refreshToken };
}

export async function login(email: string, password: string) {
  // ...existing code...
  const { accessToken, refreshToken } = await issueTokens(user.id);
  return { user, accessToken, refreshToken };
}

async function issueTokens(userId: string) {
  // ...existing code...
}

export { issueTokens as issueTokensInternal };
