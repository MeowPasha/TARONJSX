package com.taron.backend.repository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import com.taron.backend.model.Location;
import com.taron.backend.model.User;
import com.taron.backend.model.UserAuthenticationRecord;

@Component
public class ExampleInserter {
    private Logger logger = LoggerFactory.getLogger(ExampleInserter.class);

    private LocationRepository locationRepository;
    private UserRepository userRepository;
    private AuthenticationRepository authenticationRepository;

    ExampleInserter(LocationRepository locationRepository,
            UserRepository userRepository,
            AuthenticationRepository authenticationRepository) {
        this.locationRepository = locationRepository;
        this.userRepository = userRepository;
        this.authenticationRepository = authenticationRepository;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void insert() {
        logger.debug("insert Examples into db");

        locationRepository.deleteById(Location.getExampleArene().id());
        locationRepository.deleteById(Location.getExampleMesse().id());
        locationRepository.deleteById(Location.getExampleTempelhof().id());
        locationRepository.deleteById(Location.getExampleWithNoImage().id());
        locationRepository.save(Location.getExampleArene());
        locationRepository.save(Location.getExampleMesse());
        locationRepository.save(Location.getExampleTempelhof());
        locationRepository.save(Location.getExampleWithNoImage());

        userRepository.save(User.getExampleAdmina());
        userRepository.save(User.getExampleNormalo());

        authenticationRepository.save(UserAuthenticationRecord.getExampleAdmina());
        authenticationRepository.save(UserAuthenticationRecord.getExampleNormalo());
    }
}
