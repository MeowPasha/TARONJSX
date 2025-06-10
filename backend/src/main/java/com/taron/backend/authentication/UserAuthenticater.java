package com.taron.backend.authentication;

import java.nio.charset.StandardCharsets;
import java.util.Optional;
import java.util.Random;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.google.common.hash.Hashing;
import com.taron.backend.model.Result;
import com.taron.backend.model.Role;
import com.taron.backend.model.User;
import com.taron.backend.model.UserDBRecord;
import com.taron.backend.repository.UserDBRecordRepository;

@Service
public class UserAuthenticater {

    private Logger logger = LoggerFactory.getLogger(UserAuthenticater.class);

    private UserDBRecordRepository userDBRecordRepository;

    public UserAuthenticater(
            UserDBRecordRepository userDBRecordRepository) {
        this.userDBRecordRepository = userDBRecordRepository;
    }

    public Result<User> tryLogin(String userName, String password) {
        logger.debug("tryLogin userName: " + userName + ", password: " + password);
        if (userName == null) {
            return Result.error(400, "no username");
        }
        if (password == null) {
            return Result.error(400, "no password");
        }

        return this.userDBRecordRepository.findAll()
                .stream()
                .filter(userDBRecord -> userDBRecord.name().equalsIgnoreCase(userName))
                .filter(userDBRecord -> userDBRecord.passwordHash()
                        .equals(calcHash(password, userDBRecord.passwordSalt())))
                .map(userDBRecord -> userDBRecord.getUser())
                .findFirst()
                .map(Result::ok)
                .orElseGet(() -> Result.error(401, "username or password are wrong"));
    }

    public Result<User> tryRegister(String userName, String password) {
        logger.debug("tryRegister userName: " + userName + ", password: " + password);
        if (userName == null) {
            return Result.error(400, "no username");
        }
        if (password == null) {
            return Result.error(400, "no password");
        }
        if (!chechPasswordQuality(password)) {
            return Result.error(400, "password to short");
        }

        Optional<UserDBRecord> optionalUserDBRecord = this.userDBRecordRepository.findAll()
                .stream()
                .filter(userDBRecord -> userDBRecord.name().equalsIgnoreCase(userName))
                .findAny();

        if (optionalUserDBRecord.isPresent()) {
            return Result.error(400, "username not available");
        }

        var salt = getRandomString(24);

        var newUserDBRecord = new UserDBRecord(
                UUID.randomUUID().toString(),
                userName,
                Role.NORMAL,
                calcHash(password, salt),
                salt);

        this.userDBRecordRepository.save(newUserDBRecord);
        return Result.ok(newUserDBRecord.getUser());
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
        String stringToHash = password + salt;
        return Hashing.sha256().hashString(stringToHash, StandardCharsets.UTF_8).toString();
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
