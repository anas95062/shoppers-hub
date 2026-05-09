package com.shoppershub.backend.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {

    @GetMapping
    public String adminApi() {
        return "Admin API working 👑";
    }

}