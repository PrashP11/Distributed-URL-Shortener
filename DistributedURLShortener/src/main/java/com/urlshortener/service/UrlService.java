package com.urlshortener.service;

import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.entity.Url;
import com.urlshortener.exception.BadRequestException;
import com.urlshortener.exception.ResourceNotFoundException;
import com.urlshortener.repository.UrlRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UrlService {

	@Autowired
    private UrlRepository urlRepository;
	
	@Autowired
    private ShortCodeGenerator shortCodeGenerator;

    public String createShortUrl(CreateUrlRequest request) {

        String shortCode;

        if (request.getCustomAlias() != null &&
                !request.getCustomAlias().isBlank()) {

        	if (urlRepository.existsByShortCode(request.getCustomAlias())) {
        	    throw new BadRequestException("Alias already exists");
        	}

            shortCode = request.getCustomAlias();

        } else {

            do {
                shortCode = shortCodeGenerator.generateShortCode();
            } while (urlRepository.existsByShortCode(shortCode));
        }

        Url url = new Url();

        url.setOriginalUrl(request.getUrl());
        url.setShortCode(shortCode);
        url.setClickCount(0L);
        url.setCreatedAt(LocalDateTime.now());

        urlRepository.save(url);

        return shortCode;
    }
    
    @Transactional
    public Url getOriginalUrl(String shortCode) {

        Url url = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Short URL not found"));

        url.setClickCount(url.getClickCount() + 1);

        return urlRepository.save(url);
    }
    
    public Url getOriginalUrlDetails(String shortCode) {

        return urlRepository.findByShortCode(shortCode)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Short URL not found"));
    }
    
}