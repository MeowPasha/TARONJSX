package com.taron.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class IndexController {
	public IndexController() {
	}

	@GetMapping("/")
	public String index() {
		return "Hello World";
	}
}