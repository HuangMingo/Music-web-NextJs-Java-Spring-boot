package com.minhnh.musicweb.utils;

import java.text.Normalizer;
import java.util.Locale;

public class SlugUtils {
    private static String createSlug(String text) {
        if (text == null)
            return "";
        String normalized = Normalizer.normalize(text.replace('Đ', 'D').replace('đ', 'd'), Normalizer.Form.NFD);
        return normalized
                .replaceAll("\\p{M}+", "")
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
    }
}
