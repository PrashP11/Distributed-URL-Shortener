package com.urlshortener.controller;

import com.urlshortener.dto.AnalyticsResponse;
import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.dto.CreateUrlResponse;
import com.urlshortener.entity.Url;
import com.urlshortener.service.UrlService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequiredArgsConstructor
public class UrlController {

	@Autowired
    private UrlService urlService;
	
	private static final Logger logger = LoggerFactory.getLogger(UrlService.class);

	@Value("${app.base-url}")
    private String baseUrl;
	
    @PostMapping("/api/v1/urls")
    public CreateUrlResponse createShortUrl(@Valid @RequestBody CreateUrlRequest request) {
    	logger.info("Inside createShortUrl controller for request {}", request);

        String shortCode = urlService.createShortUrl(request);

        return new CreateUrlResponse( baseUrl + "/" + shortCode
        );
    }

    @GetMapping("/{shortCode}")
    public void redirect(@PathVariable String shortCode, HttpServletResponse response) throws IOException {
    	logger.info("Inside redirect controller for shortCode {}", shortCode);

        Url url = urlService.getOriginalUrl(shortCode);

        response.sendRedirect(url.getOriginalUrl());
    }
    
    @GetMapping("/api/v1/urls/{shortCode}")
    public Url getUrlDetails(@PathVariable String shortCode) {
    	logger.info("Inside getUrlDetails controller for shortCode {}", shortCode);

        return urlService.getOriginalUrl(shortCode);
    }
    
    @GetMapping("/{shortCode}/analytics")
    public ResponseEntity<AnalyticsResponse> analytics(@PathVariable String shortCode){
    	logger.info("Inside analytics controller for shortCode {}", shortCode);

        return ResponseEntity.ok(urlService.getAnalytics(shortCode));

    }
}