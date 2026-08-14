package com.urlshortener.service;

import com.urlshortener.dto.AnalyticsResponse;
import com.urlshortener.dto.ClickHistoryDto;
import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.entity.ClickHistory;
import com.urlshortener.entity.Url;
import com.urlshortener.exception.BadRequestException;
import com.urlshortener.exception.ResourceNotFoundException;
import com.urlshortener.repository.ClickHistoryRepository;
import com.urlshortener.repository.UrlRepository;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class UrlService {
	
	private static final Logger logger = LoggerFactory.getLogger(UrlService.class);

    @Autowired
    private UrlRepository urlRepository;

    @Autowired
    private SequenceGenerator sequenceGenerator;

    @Autowired
    private Base62Encoder base62Encoder;
    
    @Autowired
    private RedisCacheService cacheService;

	public String createShortUrl(CreateUrlRequest request) {
		logger.info("Creating short URL for {}", request.getUrl());

		String shortCode;
		Long sequenceId = null;

		if (request.getCustomAlias() != null && !request.getCustomAlias().trim().isEmpty()) {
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

		String originalUrl = request.getUrl().trim();

		if (!originalUrl.startsWith("http://") && !originalUrl.startsWith("https://")) {
			originalUrl = "https://" + originalUrl;
		}

		logger.info("Normalized original URL: {}", originalUrl);

		Url url = new Url();

		url.setOriginalUrl(originalUrl);
		url.setShortCode(shortCode);
		url.setClickCount(0L);
		url.setCreatedAt(LocalDateTime.now());

		if (sequenceId != null) {
			url.setSequenceId(sequenceId);
		}

		urlRepository.save(url);

		logger.info("Short URL created successfully. Short Code: {}, Original URL: {}", shortCode, originalUrl);

		return shortCode;
	}

    @Transactional
    public Url getOriginalUrl(String shortCode) {
    	logger.info("Inside getOriginalUrl function for shortcode {}", shortCode);

        String cachedUrl = cacheService.get(shortCode);
        Url url;

        if (cachedUrl != null) {
            url = urlRepository.findByShortCode(shortCode).orElseThrow(() -> new ResourceNotFoundException("Short URL not found"));

        } else {
            url = urlRepository.findByShortCode(shortCode).orElseThrow(() -> new ResourceNotFoundException("Short URL not found"));
            cacheService.save(shortCode, url.getOriginalUrl());
        }

        if (url.getExpiresAt() != null &&
            url.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("URL has expired.");
        }

        url.setClickCount(url.getClickCount() + 1);
        
    	logger.info("Returning from getOriginalUrl function with url {}", url);
        return urlRepository.save(url);
    }
    
    @Autowired
    private ClickHistoryRepository clickHistoryRepository;

    public AnalyticsResponse getAnalytics(String shortCode) {
    	logger.info("Inside getAnalytics function for shortcode {}", shortCode);

        Url url = urlRepository.findByShortCode(shortCode).orElseThrow(() -> new ResourceNotFoundException("URL not found"));

        List<ClickHistory> history = clickHistoryRepository.findAllByUrlOrderByClickedAtDesc(url);

        List<ClickHistoryDto> list = new ArrayList<>();

        for (ClickHistory click : history) {

            ClickHistoryDto dto = new ClickHistoryDto();

            dto.setIpAddress(click.getIpAddress());

            dto.setUserAgent(click.getUserAgent());

            dto.setReferer(click.getReferer());

            dto.setClickedAt(click.getClickedAt());

            list.add(dto);

        }

        AnalyticsResponse response = new AnalyticsResponse();

        response.setShortCode(url.getShortCode());

        response.setOriginalUrl(url.getOriginalUrl());

        response.setTotalClicks(url.getClickCount());

        response.setCreatedAt(url.getCreatedAt());

        response.setClickHistory(list);

    	logger.info("Returning from getAnalytics function with response {}", response);
    	
        return response;
    }
}