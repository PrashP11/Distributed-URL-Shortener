package com.urlshortener.service;

import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicLong;

@Component
public class SequenceGenerator {

    private final AtomicLong counter = new AtomicLong(1000);

    public long nextId() {
        return counter.incrementAndGet();
    }
}