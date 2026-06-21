# Week 5: Ethical Hacking & Vulnerability Assessment Report

## 1. Reconnaissance & Target Identification
* **Target Endpoint:** `http://localhost:5000/api`
* **Tools Used:** Nmap, Nikto banner grabbing
* **Findings:** Identified open HTTP port 5000. Basic banner sniffing revealed Node.js Express architecture.

## 2. SQL Injection Exploitation (SQLMap Simulation)
* **Command Tested:** `sqlmap -u "http://localhost:5000/api/login" --data="username=admin&password=xyz" --dbms=sqlite`
* **Result (Before Fix):** Vulnerable via classical form parameters. Authentication bypass achieved via `' OR '1'='1`.
* **Remediation Applied:** Migrated from dynamic string concatenation queries to **Parameterized / Prepared Statements** using `sqlite3` placeholder markers (`?`).

## 3. CSRF Vulnerability Testing (Burp Suite Simulation)
* **Vulnerability:** Cross-Site Request Forgery on profile state changes.
* **Exploitability:** High. Intercepted request lacked anti-CSRF state tracking parameters.
* **Remediation Applied:** Implemented `csurf` middleware requiring strong cryptographic validation tokens stored via double-submit cookies.