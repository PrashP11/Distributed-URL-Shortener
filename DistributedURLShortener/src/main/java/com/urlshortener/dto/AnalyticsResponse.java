package com.urlshortener.dto;

import java.time.LocalDateTime;
import java.util.List;

public class AnalyticsResponse {

    private String shortCode;

    private String originalUrl;

    private Long totalClicks;

    private LocalDateTime createdAt;

    private List<ClickHistoryDto> clickHistory;

    public AnalyticsResponse() {
    }

    public String getShortCode() {
        return shortCode;
    }

    public void setShortCode(String shortCode) {
        this.shortCode = shortCode;
    }

    public String getOriginalUrl() {
        return originalUrl;
    }

    public void setOriginalUrl(String originalUrl) {
        this.originalUrl = originalUrl;
    }

    public Long getTotalClicks() {
        return totalClicks;
    }

    public void setTotalClicks(Long totalClicks) {
        this.totalClicks = totalClicks;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<ClickHistoryDto> getClickHistory() {
        return clickHistory;
    }

    public void setClickHistory(List<ClickHistoryDto> clickHistory) {
        this.clickHistory = clickHistory;
    }

}