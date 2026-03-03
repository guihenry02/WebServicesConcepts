package com.example.crudAngular.DTO;

public record LoginResponseDTO(
        String token,
        String role,
        String email
) {}
