package com.minhnh.musicweb.models;

import java.util.Date;
import java.util.List;
import java.util.UUID;

public class Song {
    private UUID id;
    private String title, image, audio;
    private Integer durationSeconds;
    private Date releaseDate;
    private List<String> artistNames;

    public Song(UUID id, String title, String image, String audio, Integer durationSeconds, Date releaseDate,
            List<String> artistNames) {
        this.id = id;
        this.title = title;
        this.image = image;
        this.audio = audio;
        this.durationSeconds = durationSeconds;
        this.releaseDate = releaseDate;
        this.artistNames = artistNames;
    }

    public UUID getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getImage() {
        return image;
    }

    public String getAudio() {
        return audio;
    }

    public Integer getDurationSeconds() {
        return durationSeconds;
    }

    public Date getReleaseDate() {
        return releaseDate;
    }

    public List<String> getArtistNames() {
        return artistNames;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public void setAudio(String audio) {
        this.audio = audio;
    }

    public void setDurationSeconds(Integer durationSeconds) {
        this.durationSeconds = durationSeconds;
    }

    public void setReleaseDate(Date releaseDate) {
        this.releaseDate = releaseDate;
    }

    public void setArtistNames(List<String> artistNames) {
        this.artistNames = artistNames;
    }

}
