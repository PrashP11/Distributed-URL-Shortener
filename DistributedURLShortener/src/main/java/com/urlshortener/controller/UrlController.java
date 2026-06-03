package com.urlshortener.controller;

import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.dto.CreateUrlResponse;
import com.urlshortener.entity.Url;
import com.urlshortener.service.UrlService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequiredArgsConstructor
public class UrlController {

    private final UrlService urlService;

    @PostMapping("/api/v1/urls")
    public CreateUrlResponse createShortUrl(
            @Valid @RequestBody CreateUrlRequest request) {

        String shortCode = urlService.createShortUrl(request);

        return new CreateUrlResponse(
                "http://localhost:8080/" + shortCode
        );
    }

    @GetMapping("/{shortCode}")
    public void redirect(
            @PathVariable String shortCode,
            HttpServletResponse response) throws IOException {

        Url url = urlService.getOriginalUrl(shortCode);

        response.sendRedirect(url.getOriginalUrl());
    }
}