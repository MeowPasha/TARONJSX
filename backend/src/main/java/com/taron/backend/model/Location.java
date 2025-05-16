package com.taron.backend.model;

public record Location(
        String id,
        String name,
        String street,
        String zip,
        String city,
        String description,
        String imageUrl,
        String imageAlt) {
    public static Location getExample() {
        return new Location("123456789", "Hufburg", "HolzStr.", "67801", "Hufburg", "old castle in germany", null,
                "image");
    }
}