package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.model.Location;
import com.taron.backend.repository.LocationRepository;
import com.taron.backend.service.LocationService;
import com.taron.backend.service.ResponseService;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController()
public class LocationController {

    private Logger logger = LoggerFactory.getLogger(LocationController.class);

    private LocationRepository locationRepository;
    private LocationService locationService;

    public LocationController(LocationRepository locationRepository, LocationService locatioService) {
        this.locationRepository = locationRepository;
        this.locationService = locatioService;
    }

    @GetMapping("/api/location")
    public List<Location> getLocationAll() {
        return this.locationRepository.findAll();
    }

    @GetMapping("/api/location/{id}")
    public ResponseEntity<?> getLocationById(@PathVariable() String id) {
        var optLocation = this.locationRepository.findById(id);
        logger.info("GET /api/location/" + id + " " + optLocation);
        return ResponseService.create(optLocation);
    }

    @PostMapping("/api/location")
    public ResponseEntity<?> postLocationById(@RequestBody Location location) throws Exception {
        var result = this.locationService.save(location);
        logger.info("POST /api/location " + result);
        return ResponseService.create(result);
    }

    @PatchMapping("/api/location")
    public ResponseEntity<?> patchLocationById(@RequestBody Location location) throws Exception {
        var result = this.locationService.patch(location);
        logger.info("POST /api/location " + result);
        return ResponseService.create(result);
    }

    @DeleteMapping("/api/location/{id}")
    public ResponseEntity<?> deleteLocationById(@PathVariable() String id) {
        var result = this.locationService.deleteById(id);
        logger.info("DELETE /api/location/" + id + " " + result);
        return ResponseService.create(result);
    }
}
