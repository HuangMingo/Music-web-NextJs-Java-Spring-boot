package com.minhnh.musicweb.services;

import java.util.List;
import com.minhnh.musicweb.models.Genre;

public interface GenreService{
    public List<Genre> getAllGenres();
    GenreSongResponse getSongByGenreSlug(String slug);
}
