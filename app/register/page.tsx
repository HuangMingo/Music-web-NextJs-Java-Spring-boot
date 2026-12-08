'use client';

import { RegisterPage } from '../../src/components/Auth/AuthPages';
import { GuestOnly } from '../route-guards';

export default function Page() { return <GuestOnly><RegisterPage /></GuestOnly>; }
