package com.urlshortener.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "click_history")
public class ClickHistory {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String ipAddress;

	private String userAgent;

	private String referer;

	private LocalDateTime clickedAt;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "url_id")
	private Url url;

	public ClickHistory() {
	}

	public Long getId() {
		return id;
	}

	public String getIpAddress() {
		return ipAddress;
	}

	public void setIpAddress(String ipAddress) {
		this.ipAddress = ipAddress;
	}

	public String getUserAgent() {
		return userAgent;
	}

	public void setUserAgent(String userAgent) {
		this.userAgent = userAgent;
	}

	public String getReferer() {
		return referer;
	}

	public void setReferer(String referer) {
		this.referer = referer;
	}

	public LocalDateTime getClickedAt() {
		return clickedAt;
	}

	public void setClickedAt(LocalDateTime clickedAt) {
		this.clickedAt = clickedAt;
	}

	public Url getUrl() {
		return url;
	}

	public void setUrl(Url url) {
		this.url = url;
	}
}