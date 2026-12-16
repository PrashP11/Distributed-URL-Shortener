package com.urlshortener.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
public class RedisCacheService {

    private static final Logger logger = LoggerFactory.getLogger(RedisCacheService.class);
    private static final String PREFIX = "url:";

    private final RedisTemplate<String, String> redisTemplate;

    public RedisCacheService(RedisTemplate<String, String> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public void save(String key, String value, Duration ttl) {
        try {
            redisTemplate.opsForValue().set(PREFIX + key, value, ttl);
        } catch (RuntimeException e) {
            logger.warn("Redis unavailable on save, continuing without cache: {}", e.getMessage());
        }
    }

    public String get(String key) {
        try {
            return redisTemplate.opsForValue().get(PREFIX + key);
        } catch (RuntimeException e) {
            logger.warn("Redis unavailable on get, falling back to DB: {}", e.getMessage());
            return null;
        }
    }

    public void delete(String key) {
        try {
            redisTemplate.delete(PREFIX + key);
        } catch (RuntimeException e) {
            logger.warn("Redis unavailable on delete: {}", e.getMessage());
        }
    }
}