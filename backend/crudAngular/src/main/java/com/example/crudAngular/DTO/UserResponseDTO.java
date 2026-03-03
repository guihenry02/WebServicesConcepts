package com.example.crudAngular.DTO;

import com.example.crudAngular.models.UserModel;

public record UserResponseDTO(
        Long id,
        String name,
        String email
) {
    public static UserResponseDTO from(UserModel user) {
        return new UserResponseDTO(user.getId(), user.getName(), user.getEmail());
    }
}
