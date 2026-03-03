package com.example.crudAngular.services;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.example.crudAngular.models.UserModel;

@Service
public class TokenService {

    @Value("${api.security.token.secret}")
    private String secret;

    private static final String ISSUER = "crudAngular-api";

    /**
     * Gera um JWT com subject = email, claim "role" = role do usuário.
     * Expiração: 8 horas.
     */
    public String generateToken(UserModel user) {
        Algorithm algorithm = Algorithm.HMAC256(secret);
        return JWT.create()
                .withIssuer(ISSUER)
                .withSubject(user.getEmail())
                .withClaim("role", user.getRole().name())
                .withExpiresAt(Instant.now().plus(8, ChronoUnit.HOURS))
                .sign(algorithm);
    }

    /**
     * Valida o token e retorna o subject (email).
     * Lança JWTVerificationException se inválido/expirado.
     */
    public String validateToken(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            return JWT.require(algorithm)
                    .withIssuer(ISSUER)
                    .build()
                    .verify(token)
                    .getSubject();
        } catch (JWTVerificationException e) {
            return null;
        }
    }

    /**
     * Extrai a claim "role" do token sem re-validar assinatura.
     * Chame apenas após validateToken() ter retornado não-nulo.
     */
    public String extractRole(String token) {
        return JWT.decode(token).getClaim("role").asString();
    }
}
