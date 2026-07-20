package com.urlshortener.repository;

import com.urlshortener.entity.ClickHistory;
import com.urlshortener.entity.Url;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClickHistoryRepository
        extends JpaRepository<ClickHistory, Long> {

    List<ClickHistory> findByUrl(Url url);
    
    List<ClickHistory> findAllByUrlOrderByClickedAtDesc(Url url);
    
}