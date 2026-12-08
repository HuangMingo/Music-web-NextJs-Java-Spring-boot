import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import './App.css';
import { ThemeModal } from './components/ThemeModal';
import { applyTheme } from './utils/theme';
import { MusicProvider } from './context/MusicContext';
import { AuthProvider, useAuthContext } from './context/AuthContext';
import { Header } from './components/Header';
import { initMusicData } from './data/songPlaylists';
import { Player } from './components/Player';
import { useLocation } from './router';
import { Sidebar } from './components/Sidebar/Sidebar';
import { TabRadio } from './components/TabRadio/TabRadio';

type Theme = { backgroundImage?: string; playerImage?: string; [key: string]: unknown };
type CurrentUser = { id?: number } | null;

const PersonalPlaylistsContext = createContext<{ playlists: unknown[]; onPlaylistsChanged: () => void }>({ playlists: [], onPlaylistsChanged: () => {} });
export function usePersonalPlaylists() { return useContext(PersonalPlaylistsContext); }

function AppContent({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { currentUser: authUser } = useAuthContext();
  const currentUser = authUser as CurrentUser;
  const [showTheme, setShowTheme] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<Theme | null>(() => JSON.parse(localStorage.getItem('theme') || 'null'));
  const [playlists, setPlaylists] = useState<unknown[]>([]);
  const pathname = location.pathname;
  const isAuthEntryPage = pathname === '/login' || pathname === '/register';
  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isFullScreenPage = isAuthEntryPage || isAdminPage;
  const isStandalonePage = isFullScreenPage || pathname === '/dashboard';
  const pathSegments = pathname.split('/').filter(Boolean);
  const reservedTopLevelPaths = new Set(['admin', 'album', 'dashboard', 'dream', 'genres', 'genre', 'guest', 'login', 'new', 'personal', 'playlist', 'recent', 'register', 'tim-kiem']);
  const isArtistDetailPage = pathname.startsWith('/artist/') || (pathSegments.length === 1 && !reservedTopLevelPaths.has(pathSegments[0]));

  async function loadPlaylists() {
    if (!currentUser?.id) {
      setPlaylists([]);
      return;
    }
    const data = await initMusicData(currentUser.id);
    setPlaylists(Array.isArray(data) ? data : []);
  }

  useEffect(() => { loadPlaylists(); }, [currentUser?.id]);

  useEffect(() => {
    const appContainers = Array.from(document.querySelectorAll<HTMLElement>('.app__container'));
    const header = document.querySelector<HTMLElement>('.header');
    if (!header) return;
    appContainers.forEach((container) => {
      container.onscroll = () => {
        const scrolled = container.scrollTop > 5;
        header.style.backgroundColor = scrolled ? 'var(--layout-bg)' : 'transparent';
        header.style.boxShadow = scrolled ? '0 1px 1px rgba(0, 0, 0, 0.08)' : 'none';
      };
    });
    return () => { appContainers.forEach((container) => { container.onscroll = null; }); };
  }, [pathname]);

  useEffect(() => { if (currentTheme) applyTheme(currentTheme); }, [currentTheme]);

  function handleApplyTheme(theme: Theme) {
    setCurrentTheme(theme);
    localStorage.setItem('theme', JSON.stringify(theme));
  }

  const playerStyle = currentTheme?.playerImage ? { background: `url(${currentTheme.playerImage})` } : undefined;
  return (
    <MusicProvider>
      <div className={`app grid${isFullScreenPage ? ' app--full-screen' : ''}${currentTheme ? ' has__theme-img' : ''}${isArtistDetailPage ? ' app--artist-detail' : ''}`}
        style={{ backgroundImage: currentTheme?.backgroundImage ? `url(${currentTheme.backgroundImage})` : 'none' }}>
        {!isFullScreenPage && <Header onClose={() => setShowTheme(true)} />}
        {!isStandalonePage && <Sidebar onPlaylistsChanged={loadPlaylists} />}
        {pathname.startsWith('/personal') ? <PersonalPlaylistsContext.Provider value={{ playlists, onPlaylistsChanged: loadPlaylists }}>{children}</PersonalPlaylistsContext.Provider> : children}
      </div>
      {!isStandalonePage && <><TabRadio /><Player style={playerStyle} /></>}
      {showTheme && <ThemeModal onClose={() => setShowTheme(false)} onApplyTheme={handleApplyTheme} currentTheme={currentTheme} />}
      <div id="toast" />
    </MusicProvider>
  );
}

export default function App({ children }: { children: ReactNode }) {
  return <AuthProvider><AppContent>{children}</AppContent></AuthProvider>;
}
