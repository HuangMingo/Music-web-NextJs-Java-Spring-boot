'use client';

import type { ReactNode } from 'react';
import { AdminOnly } from '../route-guards';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminOnly>{children}</AdminOnly>;
}
