import { NavLink } from "../../router";
import { OutletProvider } from "../../router";
import type { ReactNode } from 'react';
import { useAuthContext } from "../../context/AuthContext";
export function Content({selectedPlaylist, setSelectedPlaylist, playlists, onPlaylistsChanged, children}: { selectedPlaylist: any; setSelectedPlaylist: any; playlists: any; onPlaylistsChanged: any; children: ReactNode }) {
    const { isAdmin } = useAuthContext();

    return (
        <>
            {/* Đầu mục chung */}
            <div className="content">
                <div className="content__navbar">
                    <div className="content__navbar-container">
                        <ul className="content__navbar-menu">
                            <NavLink to="" end className="content__navbar-item">
                                <li >
                                    <span>Tổng quan</span>
                                </li>
                            </NavLink>
                            <NavLink to="song" className="content__navbar-item">
                                <li >
                                    <span>Bài hát</span>
                                </li>
                            </NavLink>
                            <NavLink to="playlist" className="content__navbar-item">
                                <li>
                                    <span>Playlist</span>
                                </li>
                            </NavLink>
                            <NavLink to="album" className="content__navbar-item hide-on-mobile">
                                <li>
                                    <span>Album</span>
                                </li>
                            </NavLink>
                            <NavLink to="artist" className="content__navbar-item hide-on-mobile">
                                <li>
                                    <span>Nghệ sĩ</span>
                                </li>
                            </NavLink>
                        </ul>
                    </div>
                </div>
                <div className="content__container">
                    <OutletProvider context={{ selectedPlaylist, setSelectedPlaylist, playlists, onPlaylistsChanged }}>{children}</OutletProvider>
                </div>
            </div>
        </>
    )
}
