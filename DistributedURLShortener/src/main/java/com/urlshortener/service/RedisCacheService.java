package com.urlshortener.service;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Service
public class RedisCacheService {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    public void save(String key, String value) {

        redisTemplate.opsForValue()
                .set(key, value, Duration.ofHours(24));

    }

    public String get(String key) {

        return redisTemplate.opsForValue().get(key);

    }

    public void delete(String key) {

        redisTemplate.delete(key);

    }

}