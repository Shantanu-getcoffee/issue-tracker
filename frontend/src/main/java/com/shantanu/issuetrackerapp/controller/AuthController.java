package com.shantanu.issuetrackerapp.controller;

import com.shantanu.issuetrackerapp.DTO.AuthRequestDTO;
import com.shantanu.issuetrackerapp.DTO.RegisterRequestDTO;
import com.shantanu.issuetrackerapp.model.User;
import com.shantanu.issuetrackerapp.repo.UserRepository;
import com.shantanu.issuetrackerapp.service.AuthService;
import com.shantanu.issuetrackerapp.service.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequestDTO requestDTO) {
        authService.registerUser(requestDTO);
        return ResponseEntity.ok("Success");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequestDTO requestDTO) {
        boolean isValid = authService.validateCredentials(requestDTO);

        if (isValid) {
            String token = jwtService.issueToken(requestDTO.getUsername());
            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "username", requestDTO.getUsername()
            ));
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid username or password"));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }

        Map<String, String> response = new HashMap<>();
        response.put("username", principal.getName());

        return ResponseEntity.ok(response);
    }
}
