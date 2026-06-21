# Advanced Cybersecurity Enhancements — Milestone Project (Weeks 4-6)

This repository contains the practical implementation of secure application architecture, API hardening, threat mitigation, and compliance frameworks.

## 🚀 Implemented Features

### Week 4: Threat Detection & API Hardening
* **Real-time Defense Framework:** Bound API endpoint structural boundaries against automated brute-force attacks.
* **Rate Limiting:** Integrated `express-rate-limit` restricting IPs to a max of 15 requests per 15-minute window.
* **Strict CORS & Headers:** Applied `helmet` to configure robust Content Security Policy (CSP) rules and enforce HSTS over TLS.

### Week 5: Vulnerability Mitigation
* **SQL Injection Prevention:** Implemented strong parameterization techniques across database routines.
* **Anti-CSRF Tokens:** Configured secure token verification via `csurf` double-submit cookie validation modules.

### Week 6: Security Controls & Audit
* Conducted system audits mapped directly to the **OWASP Top 10** standard compliance criteria.
* Provided secure production-grade container hardening specs minimizing root access vectors.

## 🛠️ Getting Started
1. Install project dependencies: `npm install`
2. Launch the hardened secure server environment: `node server.js`