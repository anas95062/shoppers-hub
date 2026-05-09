package com.shoppershub.backend.controller;

import com.shoppershub.backend.dto.AuthRequest;
import com.shoppershub.backend.dto.AuthResponse;
import com.shoppershub.backend.model.User;
import com.shoppershub.backend.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return authService.register(user);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody AuthRequest request) {

        String token = authService.login(
                request.getEmail(),
                request.getPassword()
        );

        User user = authService.getUserByEmail(request.getEmail());

        return new AuthResponse(
                token,
                user.getRole()
        );
    }
}