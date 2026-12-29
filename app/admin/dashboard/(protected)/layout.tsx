import React from 'react';
import { redirect } from 'next/navigation';
import { requireAuth } from '@/lib/auth';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  try {
    requireAuth();
  } catch (e) {
    redirect('/admin/dashboard/login');
  }

  return (
    <div className="min-h-screen max-w-screen-xl flex bg-gray-50">
        <div className="p-6 w-full">{children}</div>
    </div>
  );
}
