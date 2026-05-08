package br.com.portfolio.fintrack.auth;

public record LoginResponse(
        String name,
        String email,
        String token
) {
}
