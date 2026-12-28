<h1 align="center">🔗 LinkForge</h1>
<h3 align="center">✨ Distributed URL Shortener ✨</h3>

<div align="center">
<img src="https://readme-typing-svg.herokuapp.com?font=Poppins&weight=700&size=30&duration=3000&pause=1000&color=00C2FF&center=true&vCenter=true&width=900&lines=🔗+Welcome+to+LinkForge;✂️+Long+URLs+In%2C+Short+Links+Out;⚡+Fast+Redirects+with+Redis;🔐+Secure+JWT+Authentication;📊+Click+Analytics+Built+In" alt="LinkForge highlights"/>
<br/>
<img src="https://img.shields.io/badge/Java-17+-orange?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java"/>
<img src="https://img.shields.io/badge/SpringBoot-Backend-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="SpringBoot"/>
<img src="https://img.shields.io/badge/MySQL-Database-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL"/>
<img src="https://img.shields.io/badge/Redis-Cache-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis"/>
<img src="https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens" alt="JWT"/>
<img src="https://img.shields.io/badge/REST-API-red?style=for-the-badge" alt="REST"/>
<img src="https://img.shields.io/badge/Rate-Limiting-blueviolet?style=for-the-badge" alt="Rate"/>
<br/><br/>
</div>

---

## 🌟 About LinkForge

LinkForge is a URL shortener built with **Spring Boot, MySQL and Redis**. It turns long addresses into short, shareable links and shows their owners how often they are clicked.

✨ Layered architecture<br>
🔐 Secure authentication<br>
⚡ Cached redirects<br>
📊 Click analytics<br>
🛡️ Rate limiting and graceful Redis fallback

---

## 🚀 Core Features

<div align="center">

| 🔐 Authentication | ✂️ Link Management | ⚙️ Performance & Reliability |
|:---:|:---:|:---:|
| JWT authentication | Custom aliases | Redis caching |
| Register and login | Link expiry | MySQL fallback |
| BCrypt password hashing | List and delete links | Async click tracking |
| Protected routes | Click analytics | Rate limiting |

</div>

---

## 🛠️ Tech Universe

<div align="center">

| Layer | Technology |
|:---:|:---:|
| ☕ Language | Java |
| 🍃 Backend | Spring Boot, Spring Security, Spring Data JPA |
| 🗄️ Database | MySQL |
| ⚡ Cache and counters | Redis |
| 🔑 Tokens | JWT |

</div>

---
## 🏗 Architecture

```text
                 ┌──────────────────┐
  Client ──────▶ │  Spring Boot app │ ──────▶ Redis (cache, IDs, rate limits)
                 └──────────────────┘
                    │            │
                    │            └─ async ─▶ Click thread pool ─┐
                    ▼                                           ▼
                  MySQL (users, links) ◀──────── clicks ────────┘
```

The app servers are stateless and can scale horizontally. MySQL and Redis are currently single instances.

## 📸 Screenshots
<div align="center">
  
### 📝 Register<br>
<img width="1904" height="1008" alt="Screenshot 2026-12-28 at 12 06 57 PM" src="https://github.com/user-attachments/assets/11a30569-1bfd-4bd3-9483-db1769efcac1" />
<br><br>

### 🔐 Login<br>
<img width="1920" height="1005" alt="Screenshot 2026-12-28 at 12 10 57 PM" src="https://github.com/user-attachments/assets/43d979d1-b254-4133-bf89-1907e5a3f7f5" />
<br><br>

### 🏠 Home<br>
<img width="1920" height="1015" alt="Screenshot 2026-12-28 at 12 15 13 PM" src="https://github.com/user-attachments/assets/11e8a5e2-43e7-4e58-91a0-cf4f54b9b3b0" />
<br><br>

### ✂️ Shorten a URL<br>
  <img width="1094" height="657" alt="Screenshot 2026-12-28 at 12 25 15 PM" src="https://github.com/user-attachments/assets/36ca8acb-ab21-43cc-bf25-70e853a4b863" />
  <img width="824" height="330" alt="Screenshot 2026-12-28 at 12 25 55 PM" src="https://github.com/user-attachments/assets/cbba4a57-9687-4e49-815c-504e7ac593ed" />
<br><br>

### ↗️ Redirect<br>
<img width="627" height="324" alt="Screenshot 2026-12-28 at 12 32 59 PM" src="https://github.com/user-attachments/assets/bc7000d6-f7a7-4cea-afdc-6eecb3d55869" />
<img width="1764" height="877" alt="Screenshot 2026-12-28 at 12 33 18 PM" src="https://github.com/user-attachments/assets/652097f8-7210-4cc3-8a5b-79057f14e240" />
<br><br>

### 🗂️ Overview and My Links<br>
<img width="813" height="433" alt="Screenshot 2026-12-28 at 12 37 50 PM" src="https://github.com/user-attachments/assets/d9e05187-8912-47ad-9fc5-888337c95357" />
<br><br>

</div>
