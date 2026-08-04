package com.urlshortener.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class Base62Encoder {

    private static final String BASE62 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
	private static final Logger logger = LoggerFactory.getLogger(UrlService.class);

    public String encode(long value) {
    	logger.info("Inside encode method for string {}", value);

    	String encodedString="";
        StringBuilder sb = new StringBuilder();

        while (value > 0) {
            sb.append(BASE62.charAt((int) (value % 62)));
            value /= 62;
        }
        
        encodedString = sb.reverse().toString();
    	logger.info("Returning from encode method encodedString {}", encodedString);

        return encodedString;
    }
}