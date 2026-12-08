'use client';

import { UserDashboardPage } from '../../src/components/Auth/AuthPages';
import { Protected } from '../route-guards';

export default function Page() { return <Protected><UserDashboardPage /></Protected>; }
