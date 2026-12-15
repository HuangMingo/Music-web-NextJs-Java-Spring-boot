package com.minhnh.musicweb.repository;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.minhnh.musicweb.models.Genre;
@Repository
public class GenreRepositoryImpl implements GenreRepository{
    private JdbcTemplate jdbcTemplate;
    @Override
    public List<Genre> findAll(){
        
    }
}
