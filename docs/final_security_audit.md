# Week 6: Security Audit & Compliance Report

## 1. Automated Security Scanning Controls
* **OWASP ZAP / Nikto:** Ran local automated audits against live endpoints. Zero critical vulnerability threat vectors remain after integrating strict Helmet configurations.
* **Lynis Security Audit:** Performed local host audit to evaluate baseline system hardening configuration rules.

## 2. OWASP Top 10 Compliance Mapping
* **A01:2021-Broken Access Control:** Mitigation enforced via precise CORS domain restrictions.
* **A03:2021-Injection:** Resolved entirely via Parameterized Queries across backend routes.
* **A05:2021-Security Misconfiguration:** Managed using secure Helmet middleware policy headers (`Strict-Transport-Security`, `X-Content-Type-Options`).

## 3. Secure Container Build Framework
* Multi-stage builds specified using a minimal `node:alpine` base distribution layer.
* Active execution container privileges dropped to the non-root system user account `node` to prevent container-breakout vulnerability exposure.