// app/providers.tsx
'use client';
import { SessionContextProvider } from '@supabase/auth-helpers-react';
import { createClient } from '../lib/supabaseClient';
import { ReactNode, useState } from 'react';

export default function Providers({ children }: { children: ReactNode }) {
  const [supabase] = useState(() => createClient());
  return (
    <SessionContextProvider supabaseClient={supabase}>
      {children}
    </SessionContextProvider>
  );
}
