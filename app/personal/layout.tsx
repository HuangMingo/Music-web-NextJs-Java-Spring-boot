'use client';

import type { ReactNode } from 'react';
import { useAuthContext } from '../../src/context/AuthContext';
import { GuestPage } from '../../src/components/Auth/AuthPages';
import { TabPersonal } from '../../src/components/TabPersonal/TabPersonal';
import { usePersonalPlaylists } from '../../src/App';

export default function PersonalLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthContext();
  const { playlists, onPlaylistsChanged } = usePersonalPlaylists();
  return isAuthenticated
    ? <TabPersonal playlists={playlists} onPlaylistsChanged={onPlaylistsChanged}>{children}</TabPersonal>
    : <GuestPage />;
}
