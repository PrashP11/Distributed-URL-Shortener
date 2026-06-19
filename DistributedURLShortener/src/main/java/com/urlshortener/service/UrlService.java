package com.urlshortener.service;

import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.entity.Url;
import com.urlshortener.exception.BadRequestException;
import com.urlshortener.exception.ResourceNotFoundException;
import com.urlshortener.repository.UrlRepository;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UrlService {

    @Autowired
    private UrlRepository urlRepository;

    @Autowired
    private SequenceGenerator sequenceGenerator;

    @Autowired
    private Base62Encoder base62Encoder;

    public String createShortUrl(CreateUrlRequest request) {

        String shortCode;
        Long sequenceId = null;

        if (request.getCustomAlias() != null &&
                !request.getCustomAlias().trim().isEmpty()) {

            if (urlRepository.existsByShortCode(request.getCustomAlias())) {
                throw new BadRequestException("Alias already exists");
            }

            shortCode = request.getCustomAlias();

        } else {

            sequenceId = sequenceGenerator.nextId();
            shortCode = base62Encoder.encode(sequenceId);

            while (urlRepository.existsByShortCode(shortCode)) {
                sequenceId = sequenceGenerator.nextId();
                shortCode = base62Encoder.encode(sequenceId);
            }
        }

        Url url = new Url();

        url.setOriginalUrl(request.getUrl());
        url.setShortCode(shortCode);
        url.setClickCount(0L);
        url.setCreatedAt(LocalDateTime.now());

        if (sequenceId != null) {
            url.setSequenceId(sequenceId);
        }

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