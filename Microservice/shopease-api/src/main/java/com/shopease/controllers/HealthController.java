package com.shopease.controllers;

import java.time.Instant;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

 record PingResponse(String status, Instant time){};

 @GetMapping("/api/v1/ping")
 public PingResponse ping() {
    return new PingResponse("UP", Instant.now());
 }

}