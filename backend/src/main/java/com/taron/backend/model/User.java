package com.taron.backend.model;

public record User(
        String id,
        String name,
        Role role) {

    public static User getExampleAdmina() {
        return new User("1776cb5a-5cc1-4853-b32f-a7ad8597fc6e", "Admina", Role.ADMIN);
    }

    public static User getExampleNormalo() {
        return new User("0322bc8d-d2c0-4847-87d7-0dd328c72d41", "Normalo", Role.NORMAL);
    }
}