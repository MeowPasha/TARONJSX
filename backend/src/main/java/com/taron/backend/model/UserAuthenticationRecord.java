package com.taron.backend.model;

public record UserAuthenticationRecord(
                User user,
                String passwordHash,
                String passwordSalt) {

        public static UserAuthenticationRecord getExampleAdmina() {
                return new UserAuthenticationRecord(User.getExampleAdmina(), null, null);
        }
}