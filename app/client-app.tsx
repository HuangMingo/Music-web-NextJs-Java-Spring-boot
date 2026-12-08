'use client';

import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';

const App = dynamic(() => import('../src/App'), { ssr: false });

export default function ClientApp({ children }: { children: ReactNode }) { return <App>{children}</App>; }
