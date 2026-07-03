import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { db } from '@/db';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  emailAndPassword: {
    enabled: true,
  },
  pages: {
    signIn: '/login',
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});

export const getSession = async (): Promise<unknown> => auth.api.getSession({
  headers: await headers(),
});

export function redirectToLogin(
  currentPath: string,
  searchParams?: { [key: string]: string | string[] | undefined }
): never {
  
  let fullPath = currentPath;
  
  if (searchParams) {
    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) value.forEach((v) => params.append(key, v));
        else params.set(key, value);
      }
    });

    const queryString = params.toString();

    if (queryString) fullPath = `${currentPath}?${queryString}`;
  }

  const returnTo = encodeURIComponent(fullPath);
  redirect(`/login?returnTo=${returnTo}`);
}
