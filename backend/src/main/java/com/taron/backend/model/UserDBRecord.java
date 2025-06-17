package com.taron.backend.model;

import com.taron.backend.authentication.UserAuthenticater;

public record UserDBRecord(
                String id,
                String name,
                Role role,
                String passwordHash,
                String passwordSalt) {

        public User getUser() {
                return new User(this.id(), this.name(), this.role());
        }

        public static UserDBRecord getExampleAdmina() {
                String password = "admina";
                String salt = "somethingsalty";
                return new UserDBRecord(
                                User.getExampleAdmina().id(),
                                User.getExampleAdmina().name(),
                                User.getExampleAdmina().role(),
                                UserAuthenticater.calcHash(password, salt),
                                salt);
        }

        public static UserDBRecord getExampleNormalo() {
                String password = "normalo";
                String salt = "somethingsalty";
                return new UserDBRecord(
                                User.getExampleNormalo().id(),
                                User.getExampleNormalo().name(),
                                User.getExampleNormalo().role(),
                                UserAuthenticater.calcHash(password, salt),
                                salt);
        }
}