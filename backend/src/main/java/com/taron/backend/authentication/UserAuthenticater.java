package com.taron.backend.authentication;

import java.nio.charset.StandardCharsets;
import java.util.Optional;
import java.util.Random;

import org.springframework.stereotype.Service;

import com.google.common.hash.Hashing;
import com.taron.backend.model.User;
import com.taron.backend.repository.AuthenticationRepository;
import com.taron.backend.repository.UserRepository;

@Service
public class UserAuthenticater {

    private UserRepository userRepository;
    private AuthenticationRepository authenticationRepository;

    public UserAuthenticater(
            UserRepository userRepository,
            AuthenticationRepository authenticationRepository) {
        this.userRepository = userRepository;
        this.authenticationRepository = authenticationRepository;
    }

    public Optional<User> tryLogin(String name, String password) {
        return Optional.empty();
    }

    public static boolean chechPasswordQuality(String password) {
        if (password == null) {
            return false;
        }
        if (password.length() < 4) {
            return false;
        }
        return true;
    }

    public static String calcHash(String password, String salt) {
        salt = correctSalt(salt);
        String stringToHash = password + salt;
        return Hashing.sha256().hashString(stringToHash, StandardCharsets.UTF_8).toString();
    }

    public static String correctSalt(String salt) {
        if (salt == null || salt.length() < 10) {
            return getRandomString(10);
        }
        return salt;
    }

    public static String getRandomString(int length) {
        String characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        StringBuilder result = new StringBuilder();
        Random random = new Random();
        for (int i = 0; i < length; i++) {
            int index = random.nextInt(characters.length());
            result.append(characters.charAt(index));
        }
        return result.toString();
    }
}
