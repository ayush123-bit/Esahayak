// lib/supabaseClient.ts
'use client';
import { createBrowserSupabaseClient } from '@supabase/auth-helpers-nextjs';
import type { Database } from '../types/database'; // Import your database types

// Option 1: Use Database type if you have it
let client: ReturnType<typeof createBrowserSupabaseClient<Database>> | null = null;

export function createClient() {
  if (!client) {
    client = createBrowserSupabaseClient<Database>({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
      supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    });
  }
  return client;
}

// Alternative Option 2: If you don't have database types, use a simpler approach
/*
let client: ReturnType<typeof createBrowserSupabaseClient> | null = null;

export function createClient() {
  if (!client) {
    client = createBrowserSupabaseClient({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
      supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    });
  }
  return client;
}
*/