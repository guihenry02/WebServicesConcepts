package com.example.crudAngular.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.crudAngular.models.UserModel;
import com.example.crudAngular.repository.UserRepository;
import com.example.crudAngular.types.Role;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * Seed: cria um usuário admin na primeira inicialização,
 * caso ainda não exista nenhum admin no banco.
 *
 * Credenciais padrão (mude antes de ir para produção):
 *   email:  admin@admin.com
 *   senha:  admin123
 */
@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataSeeder {

    @Bean
    CommandLineRunner seedAdmin(UserRepository repo, PasswordEncoder encoder) {
        return args -> {
            String adminEmail = "admin@admin.com";
            if (repo.findByEmail(adminEmail).isEmpty()) {
                UserModel admin = UserModel.builder()
                        .name("Administrator")
                        .email(adminEmail)
                        .password(encoder.encode("admin123"))
                        .role(Role.ROLE_ADMIN)
                        .build();
                repo.save(admin);
                log.info(">>> Admin criado: {} / senha: admin123", adminEmail);
            }
        };
    }
}
