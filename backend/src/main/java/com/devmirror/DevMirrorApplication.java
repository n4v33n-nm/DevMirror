package com.devmirror;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the DevMirror Spring Boot application.
 * Initializes Spring context, auto-configuration, and embedded servlet container.
 */
@SpringBootApplication
public class DevMirrorApplication {

    public static void main(String[] args) {
        SpringApplication.run(DevMirrorApplication.class, args);
    }
}
