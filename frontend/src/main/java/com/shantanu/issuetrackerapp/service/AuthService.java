package com.shantanu.issuetrackerapp.service;

import com.shantanu.issuetrackerapp.DTO.AuthRequestDTO;
import com.shantanu.issuetrackerapp.DTO.RegisterRequestDTO;
import com.shantanu.issuetrackerapp.model.User;
import com.shantanu.issuetrackerapp.repo.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public void registerUser(RegisterRequestDTO requestDTO) {
        User user = new User();
        user.setUsername(requestDTO.getUsername());
        user.setPassword(requestDTO.getPassword());
        user.setEmail(requestDTO.getEmail());
        userRepository.save(user);
    }

    public boolean validateCredentials(AuthRequestDTO request) {
        Optional<User> userOpt = userRepository.findByUsername(request.getUsername());
        return userOpt.isPresent() && userOpt.get().getPassword().equals(request.getPassword());
    }
}
