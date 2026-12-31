package com.urlshortener.service;

import com.urlshortener.dto.ClickEvent;
import com.urlshortener.entity.ClickHistory;
import com.urlshortener.entity.Url;
import com.urlshortener.repository.ClickHistoryRepository;
import com.urlshortener.repository.UrlRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class ClickTrackingService {

    private static final Logger logger = LoggerFactory.getLogger(ClickTrackingService.class);

    private final UrlRepository urlRepository;
    private final ClickHistoryRepository clickHistoryRepository;

    public ClickTrackingService(UrlRepository urlRepository,
                                ClickHistoryRepository clickHistoryRepository) {
        this.urlRepository = urlRepository;
        this.clickHistoryRepository = clickHistoryRepository;
    }

    @Async("clickExecutor")
    @Transactional
    public void recordClick(ClickEvent event) {
        Optional<Url> url = urlRepository.findByShortCode(event.shortCode());
        if (url.isEmpty()) {
            logger.debug("Click for unknown code {}, ignoring", event.shortCode());
            return;
        }

        ClickHistory click = new ClickHistory();
        click.setUrl(url.get());
        click.setIpAddress(truncate(event.ipAddress(), 45));
        click.setUserAgent(truncate(event.userAgent(), 512));
        click.setReferer(truncate(event.referer(), 2048));
        click.setClickedAt(event.clickedAt());
        clickHistoryRepository.save(click);

        urlRepository.incrementClickCount(event.shortCode());
    }

    private String truncate(String value, int max) {
        if (value == null) return null;
        return value.length() <= max ? value : value.substring(0, max);
    }
}