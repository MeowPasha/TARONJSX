package com.taron.backend.model;

public record Location(
        String id,
        String name,
        String street,
        String zip,
        String city,
        String description,
        String imageUrl,
        String imageAlt,
        String creatorId) {

    public static Location getExample() {
        return new Location("d4b98b08-5d4a-4e34-97e1-cf91eb55c8f1", "Hufburg", "HolzStr.", "67801", "Hufburg",
                "old castle in germany", null, "image", User.getExampleAdmina().id());
    }

    public static Location getExampleTempelhof() {
        return new Location("be0e707c-6d9f-4af9-9769-fd18e2234d6a", "Tempelhof", "Platz der Luftbrücke 5", "12101",
                "Berlin", "The roof of the hanga offer a large area for solar modules",
                "http://127.0.0.1:6060/images/tempelhof.jpg", "Pictures of the hanga roof",
                User.getExampleAdmina().id());
    }

    public static Location getExampleArene() {
        return new Location("79457e11-4e6b-4b92-a9aa-67623d6d89de", "Arena Berlin", "Eichenstraße 4.", "12435",
                "Berlin", "The roof of the event area offer a large area for solar modules",
                "http://127.0.0.1:6060/images/arenaBerlin.jpg", "Pictures of the roof of the event area",
                User.getExampleAdmina().id());
    }

    public static Location getExampleMesse() {
        return new Location("e8245e50-3d07-40c7-a84c-b749eab3b368", "Messe Berlin", "Messedamm", "14055", "Berlin",
                "The roofs of the halls offer a large area for solar modules",
                "http://127.0.0.1:6060/images/messeBerlin.jpg", "Pictures of the roofs of the halls",
                User.getExampleAdmina().id());
    }

    public static Location getExampleWithNoImage() {
        return new Location("db95ec0a-9e7b-4afe-bc79-446f42b89c6b", "Deutsche Post Briefzentrum", "Eresburgstraße 21",
                "12103", "Berlin", "The roofs of the hall offer a large area for solar modules",
                null, "Pictures of the roofs of the side", User.getExampleAdmina().id());
    }
}