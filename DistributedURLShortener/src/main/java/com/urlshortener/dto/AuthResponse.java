package com.urlshortener.dto;

public record AuthResponse(String token, String tokenType, long expiresInSeconds, String name, String email) {
}