package com.example.crudAngular.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.crudAngular.DTO.LoginRequestDTO;
import com.example.crudAngular.DTO.LoginResponseDTO;
import com.example.crudAngular.models.UserModel;
import com.example.crudAngular.repository.UserRepository;
import com.example.crudAngular.services.TokenService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    /**
     * POST /auth/login
     * Recebe email + senha, valida credenciais e,
     * se o usuário tiver role ROLE_ADMIN, devolve o JWT.
     * Usuários ROLE_USER recebem 403 Forbidden.
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody @Valid LoginRequestDTO dto) {

        UserModel user = userRepository.findByEmail(dto.email())
                .orElse(null);

        // Credenciais inválidas → 401
        if (user == null || !passwordEncoder.matches(dto.password(), user.getPassword())) {
            return ResponseEntity.status(401).build();
        }

        // Apenas admins podem acessar o painel
        if (user.getRole() != com.example.crudAngular.types.Role.ROLE_ADMIN) {
            return ResponseEntity.status(403).build();
        }

        String token = tokenService.generateToken(user);
        return ResponseEntity.ok(new LoginResponseDTO(token, user.getRole().name(), user.getEmail()));
    }
}
