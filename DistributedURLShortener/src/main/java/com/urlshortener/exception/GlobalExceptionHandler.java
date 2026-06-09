package com.urlshortener.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.urlshortener.dto.ErrorResponse;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(
            ResourceNotFoundException ex) {

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
        		.body(new ErrorResponse(
        		        ex.getMessage(),
        		        HttpStatus.NOT_FOUND.value(),
        		        LocalDateTime.now()
        		));
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ErrorResponse> handleBadRequest(
            BadRequestException ex) {

    	return ResponseEntity.badRequest()
        		.body(new ErrorResponse(
        		        ex.getMessage(),
        		        HttpStatus.BAD_REQUEST.value(),
        		        LocalDateTime.now()
        		));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(
            MethodArgumentNotValidException ex) {

        String message = ex.getBindingResult()
                .getFieldError()
                .getDefaultMessage();

        return ResponseEntity.badRequest()
        		.body(new ErrorResponse(
        		        message,
        		        HttpStatus.BAD_REQUEST.value(),
        		        LocalDateTime.now()
        		));
    }
}