package com.urlshortener.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class CreateUrlRequest {

    @NotBlank(message = "URL is required")
    @Size(max = 2048, message = "URL must be at most 2048 characters")
    private String url;

    @Pattern(regexp = "^(|[a-zA-Z0-9_-]{3,30})$",
             message = "Alias must be 3-30 characters: letters, digits, '-' or '_'")
    private String customAlias;

    @Min(value = 1, message = "expiryDays must be at least 1")
    @Max(value = 365, message = "expiryDays must be at most 365")
    private Integer expiryDays;

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getCustomAlias() { return customAlias; }
    public void setCustomAlias(String customAlias) { this.customAlias = customAlias; }

    public Integer getExpiryDays() { return expiryDays; }
    public void setExpiryDays(Integer expiryDays) { this.expiryDays = expiryDays; }
}