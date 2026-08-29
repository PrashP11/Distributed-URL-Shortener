# 🔗 LinkForge — Distributed URL Shortener

A modern, scalable and production-oriented URL shortening platform built using **Spring Boot, MySQL, Redis and React**.

LinkForge converts long URLs into short, easy-to-share links while providing caching, click tracking, custom aliases and analytics.

---

## 🚀 Features

- 🔗 Shorten long URLs
- ⚡ Fast URL redirection
- 🎯 Custom URL aliases
- ⏳ URL expiry support
- 🚀 Redis caching for faster lookups
- 📊 Click tracking and analytics
- 🔐 Input validation
- 🛡️ Global exception handling
- 📝 Structured application logging
- 🎨 Modern React frontend
- ✨ Animated glassmorphism UI
- 📱 Responsive design
- 🗄️ MySQL persistence
- 🔢 Base62 short-code generation
- 🆔 Sequence-based unique ID generation
- 🔄 RESTful APIs
- 🐳 Docker-ready Redis setup

---

# 🏗️ Architecture

```text
                         ┌─────────────────────┐
                         │                     │
                         │      React UI       │
                         │     LinkForge       │
                         │                     │
                         └──────────┬──────────┘
                                    │
                                    │ HTTP / REST
                                    ▼
                         ┌─────────────────────┐
                         │                     │
                         │   Spring Boot API   │
                         │                     │
                         │   UrlController     │
                         │   UrlService        │
                         │                     │
                         └─────────┬───────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
                    ▼                             ▼
          ┌─────────────────┐            ┌─────────────────┐
          │                 │            │                 │
          │      Redis      │            │      MySQL      │
          │     Cache       │            │    Database     │
          │                 │            │                 │
          └─────────────────┘            └─────────────────┘
