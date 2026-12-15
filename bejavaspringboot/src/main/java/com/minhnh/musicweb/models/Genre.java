package com.minhnh.musicweb.models;

import java.util.UUID;

public class Genre {
    private UUID id;
    private String name, image;
    public Genre(UUID id, String name, String image) {
        this.id = id;
        this.name = name;
        this.image = image;
    }
    public UUID getId() {
        return id;
    }
    public String getName() {
        return name;
    }
    public String getImage() {
        return image;
    }
    public void setId(UUID id) {
        this.id = id;
    }
    public void setName(String name) {
        this.name = name;
    }
    public void setImage(String image) {
        this.image = image;
    }
    
}
