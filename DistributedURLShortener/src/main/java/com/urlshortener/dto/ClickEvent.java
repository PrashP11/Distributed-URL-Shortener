package com.urlshortener.dto;

import java.time.LocalDateTime;

public record ClickEvent(
        String shortCode,
        String ipAddress,
        String userAgent,
        String referer,
        LocalDateTime clickedAt) {
}