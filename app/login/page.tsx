'use client';

import { LoginPage } from '../../src/components/Auth/AuthPages';
import { GuestOnly } from '../route-guards';

export default function Page() { return <GuestOnly><LoginPage /></GuestOnly>; }
