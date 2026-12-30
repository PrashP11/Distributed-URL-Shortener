package com.urlshortener.repository;

import com.urlshortener.entity.ClickHistory;
import com.urlshortener.entity.Url;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ClickHistoryRepository extends JpaRepository<ClickHistory, Long> {

    List<ClickHistory> findTop100ByUrlOrderByClickedAtDesc(Url url);

    @Modifying
    @Query("delete from ClickHistory c where c.url.id = :urlId")
    int deleteByUrlId(@Param("urlId") Long urlId);
}
