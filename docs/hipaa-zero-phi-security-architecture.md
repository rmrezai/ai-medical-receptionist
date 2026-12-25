# Dual-Boundary Zero-PHI Web Sandbox & Signed HIPAA BAA Telephony Architecture

Clinistry AI Receptionist ([https://www.clinistryhealth.com/ai-receptionist](https://www.clinistryhealth.com/ai-receptionist?utm_source=github&utm_medium=security_doc&utm_campaign=ai_medical_receptionist)) enforces a strict two-tier compliance boundary engineered by **Clinistry, LLC**:

1. **Tier 1 — Public Browser Sandbox = Strict Zero-PHI (`45 CFR § 164.514(b)` Safe Harbor):**
   - Public web visitors test live full-duplex voice, multi-physician scheduling, 5-consent ESIGN gating, CPT/LCD pre-checks, and FHIR R4 referral staging immediately with synthetic patient fixtures and zero login friction.
   - Zero `host_permissions` or `content_scripts` scraping in companion Manifest V3 EHR side-panels ([CISO Security Brief](https://www.clinistryhealth.com/ciso-security-brief?utm_source=github&utm_medium=security_doc&utm_campaign=ai_medical_receptionist)).

2. **Tier 2 — Dedicated Live Clinic Phone Lines = Executed HIPAA BAA:**
   - Dedicated clinic telephone lines and `*71` / `*92` forwarded numbers run under a signed HIPAA Business Associate Agreement with **zero audio recording retention**, **zero AI model training on patient conversations**, TLS 1.3 transport encryption, and month-to-month cancellation freedom.
   - Deterministic **§8 Emergency Red-Flag Interruption** halts intake immediately on chest pain, focal stroke signs, severe dyspnea, anaphylaxis, or crisis keywords and instructs the caller to dial **911** or **988**.
