package com.taron.backend.model;

import com.taron.backend.authentication.UserAuthenticater;

public record UserAuthenticationRecord(
                String id,
                String userId,
                String passwordHash,
                String passwordSalt) {

        public static UserAuthenticationRecord getExampleAdmina() {
                String password = "admina";
                String salt = "somethingsalty";
                return new UserAuthenticationRecord(
                                "066d3863-aab9-4bc5-9860-6d22e61ceb45",
                                User.getExampleAdmina().id(),
                                UserAuthenticater.calcHash(password, salt),
                                salt);
        }

        public static UserAuthenticationRecord getExampleNormalo() {
                String password = "normalo";
                String salt = "somethingsalty";
                return new UserAuthenticationRecord(
                                "651fe5bb-e2c2-4cfb-8982-f585d1525fb9",
                                User.getExampleNormalo().id(),
                                UserAuthenticater.calcHash(password, salt),
                                salt);
        }
}