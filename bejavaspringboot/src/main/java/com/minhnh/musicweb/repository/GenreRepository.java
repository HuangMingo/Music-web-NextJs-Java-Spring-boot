package com.minhnh.musicweb.repository;

import java.util.List;
import java.util.UUID;

import com.minhnh.musicweb.models.Genre;
import com.minhnh.musicweb.models.Song;

public interface GenreRepository {
    List<Genre> findAll();
    List<Song> findSongsByGenreId(UUID genreId);
}
