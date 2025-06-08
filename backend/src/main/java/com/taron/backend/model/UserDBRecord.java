package com.taron.backend.model;

import com.taron.backend.authentication.UserAuthenticater;

public record UserDBRecord(
                String id,
                String name,
                Role role,
                String passwordHash,
                String passwordSalt) {

        public static User getUser(UserDBRecord userDBRecord) {
                return new User(userDBRecord.id(), userDBRecord.name(), userDBRecord.role());
        }

        public static UserDBRecord getExampleAdmina() {
                String password = "admina";
                String salt = "somethingsalty";
                return new UserDBRecord(
                                "066d3863-aab9-4bc5-9860-6d22e61ceb45",
                                "Admina",
                                Role.ADMIN,
                                UserAuthenticater.calcHash(password, salt),
                                salt);
        }

        public static UserDBRecord getExampleNormalo() {
                String password = "normalo";
                String salt = "somethingsalty";
                return new UserDBRecord(
                                "651fe5bb-e2c2-4cfb-8982-f585d1525fb9",
                                "Normalo",
                                Role.NORMAL,
                                UserAuthenticater.calcHash(password, salt),
                                salt);
        }
}