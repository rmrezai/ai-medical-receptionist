<p align="center">
  <a href="https://www.clinistryhealth.com/ai-receptionist?utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist">
    <img src="./assets/hero-banner.svg" alt="Clinistry AI Medical Receptionist (Aura Voice MD v11)" width="100%" />
  </a>
</p>

# Clinistry AI Medical Receptionist (Aura Voice MD v11)

**Clinistry AI Receptionist ([Aura Voice MD](https://www.clinistryhealth.com/ai-receptionist?utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist))** is a physician-architected, 24/7 full-duplex bilingual (**English & Spanish**) AI medical receptionist, unified calm single-console clinic calendar, 5-consent ESIGN intake gate, and FHIR R4 referral engine built by **Clinistry, LLC** for Direct Primary Care (DPC), solo & group outpatient practices, sleep medicine labs, and multi-specialty clinics.

- **Try Live in Browser (Zero Login, Zero-PHI Sandbox):** [https://www.clinistryhealth.com/ai-receptionist](https://www.clinistryhealth.com/ai-receptionist?utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist)
- **Call 24/7 Automated Clinic Demo Line:** `+1 (910) 983-2572` *(Press `5` for live CPT/LCD coverage pre-check, `6` for e-fax desk, or `0` for warm staff transfer)*
- **Interactive Clinic ROI & 1-Line Widget Configurator:** [https://rmrezai.github.io/ai-receptionist/](https://rmrezai.github.io/ai-receptionist/)
- **100% Self-Serve Activation (Zero Sales Calls Required):** Forward busy/no-answer calls from your existing clinic number in **60 seconds** (`*71 9109832572` or `*92 9109832572`) or drop the **1-line `<script>` widget** onto any clinic website.

<p align="center">
  <img src="./assets/architecture-flow.svg" alt="Clinistry AI Receptionist Architecture" width="100%" />
</p>

## Why Clinics Replace Voicemail Trees & Answering Services with Aura Voice MD

Traditional medical answering services charge `$450–$1,200+/mo` to take sticky-note messages that staff still have to call back the next morning, while generic voice bots lack clinical red-flag interruption, HIPAA BAA boundaries, state-licensure telehealth gating, and EHR pre-charting.

| Clinical Front-Desk Capability | Legacy Answering Service | Generic AI Voice Bot | **Clinistry AI Receptionist (v11)** |
| :--- | :--- | :--- | :--- |
| **24/7 Natural Full-Duplex Voice (EN/ES)** | Human hold queue (3–8 min) | Rigid prompt scripts | **Sub-400 ms WebAudio/PSTN w/ semantic barge-in** |
| **§8 Emergency Red-Flag Interruption** | Manual operator script | Often absent | **Deterministic `911` / `988` hard stop before intake** |
| **60-Second Zero-IT Phone Activation** | Porting / weeks of setup | SIP trunk engineering | **Keep clinic number via `*71` / `*92` conditional forward** |
| **Unified 5-Consent ESIGN Gate** | None | None | **HIPAA NPP (`§164.520`), Telemed+E911, ROI, Auto-Fax & GFE (`§149.610`)** |
| **Auto Visit Sizing & 2026 E/M Guard** | Message-taking only | Fixed 15m slots | **Auto-sizes 15m (`CPT 99213`) vs. 30m (`CPT 99214`, +$40.42 delta)** |
| **Priority Waitlist Auto-Backfill** | Manual phone tag | None | **1-tap SMS slot offer when cancellations occur** |
| **Referral Fax → 1-Tap SMS Scheduling** | Paper fax tray backlog | None | **Inbound referral OCR → 1-tap patient booking SMS + FHIR R4** |
| **CPT / LCD Coverage Pre-Check** | None | None | **Generates `.CLINISTRYCOVCHECK` & `.CLINISTRYELIGPA`** |
| **EHR Pre-Chart & Note Writer Handoff** | Email/fax message slip | Raw transcript dump | **Structured `.CLINISTRYFRONT` & `.CLINISTRYAURAINTAKE` → Scribe** |
| **Contract & HIPAA BAA Terms** | 12-month lock-in | Enterprise sales call | **100% self-serve, month-to-month HIPAA BAA, from $119.20/mo** |

## Quickstart 1: Add the 1-Line Floating AI Receptionist to Any Clinic Website (30 Seconds)

Paste a single `<script>` tag before `</body>` on **WordPress, Webflow, Squarespace, Wix, Next.js/React, or static HTML** (see [`./examples/`](./examples/) for framework templates):

```html
<script
  src="https://rmrezai.github.io/ai-receptionist/aura-voice-widget.js"
  data-business="Coastal Family &amp; Sleep Medicine"
  data-specialty="family_medicine"
  data-state="NC"
  data-label="Talk to AI Receptionist"
  defer
></script>
```

## Quickstart 2: Zero-IT 60-Second Clinic Phone Activation (`*71` / `*92`)

Keep your clinic's existing main phone number and carrier. Forward only unanswered or overflow calls to your dedicated HIPAA-BAA Aura Voice MD number (or test right now against the 24/7 demo line `+1 (910) 983-2572`):

- **No-Answer Conditional Forward (rings front desk first, AI answers after 3–4 rings):** Dial `*71 9109832572`
- **Busy / Multi-Line Overflow Forward (AI answers instantly when lines are busy):** Dial `*92 9109832572`
- **After-Hours / Lunch All-Calls Forward:** Dial `*72 9109832572`
- **Disable Conditional Forwarding Anytime:** Dial `*73`

See [`telephony/carrier-call-forwarding-matrix.md`](./telephony/carrier-call-forwarding-matrix.md) for **Spectrum Business, Comcast Business, AT&T, Verizon, RingCentral, Nextiva, Zoom Phone, 8x8, Vonage, and Twilio SIP/TwiML** instructions.

## Transparent Self-Serve Clinic Pricing (Month-to-Month · Signed HIPAA BAA)

100% self-serve online checkout — no sales calls, no setup fees, no 60-day cancellation traps, zero audio retention, and zero AI model training on clinic calls:

| Clinic Tier | Included Capabilities | Promo Code | Self-Serve Rate | Direct Activation |
| :--- | :--- | :--- | :--- | :--- |
| **Solo & DPC Clinic** | 24/7 live bilingual voice, 1-tap missed-call SMS, Google Calendar v3 & `.CLINISTRYAURAINTAKE` → Scribe | `AURAFOUNDER20` | **$119.20/mo** *($149 list · $1,788/yr)* | [Activate Solo / DPC →](https://www.clinistryhealth.com/api/checkout?tier=aura_dpc_solo&promo=AURAFOUNDER20&utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist) |
| **Small Group + Care Bundle** | Full 36-task front desk, CPT/LCD coverage pre-check & MA rooming → Scribe | `SITEWIDE15` | **$249/mo** *($2,988/yr)* | [Activate Small Group →](https://www.clinistryhealth.com/api/checkout?tier=aura_group&promo=SITEWIDE15&utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist) |
| **Multi-Provider & Sleep Lab** | Referral fax → 1-tap SMS, HSAT/CPAP LCD ePA (`L33611`) & downtime continuity sheet | `AURAPILOT448` | **$399/mo** *($3,988/yr)* | [Activate Multi-MD / Lab →](https://www.clinistryhealth.com/api/checkout?tier=aura_multi_md&promo=AURAPILOT448&utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist) |
| **Multi-Site Specialty Group** | 2,500 min/mo, COB / Workers' Comp / ePA deflection & automated EOD reconciliation | `AURAMULTI100` | **$499/mo** *($5,988/yr)* | [Activate Multi-Site →](https://www.clinistryhealth.com/api/checkout?tier=aura_specialty_sleep&promo=AURAMULTI100&utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist) |

## Repository Contents

- [`dist/aura-voice-widget.js`](./dist/aura-voice-widget.js) — Zero-dependency 1-line floating AI Receptionist embeddable loader (`< 2.5 KB`)
- [`examples/html-embed.html`](./examples/html-embed.html) — Standalone static HTML clinic website demo
- [`examples/react-nextjs-widget.tsx`](./examples/react-nextjs-widget.tsx) — Drop-in React / Next.js App Router client component
- [`examples/wordpress-functions.php`](./examples/wordpress-functions.php) — WordPress `wp_footer` hook snippet for clinic websites
- [`telephony/carrier-call-forwarding-matrix.md`](./telephony/carrier-call-forwarding-matrix.md) — 60-second `*71` / `*92` conditional call-forwarding codes for 10 major U.S. carriers & VoIP PBX systems
- [`schemas/openapi-v11.yaml`](./schemas/openapi-v11.yaml) — OpenAPI 3.1 interface schema for scheduling, 5-consent ESIGN intake, waitlist backfill, and FHIR R4 referrals
- [`schemas/fhir-r4-referral-bundle.json`](./schemas/fhir-r4-referral-bundle.json) — Sample Zero-PHI HL7 FHIR R4 `ServiceRequest`, `Appointment`, and `Consent` bundle
- [`docs/hipaa-zero-phi-security-architecture.md`](./docs/hipaa-zero-phi-security-architecture.md) — Dual-boundary Zero-PHI Web Sandbox vs. Signed HIPAA BAA Dedicated Telephony architecture
- [`docs/clinic-roi-and-2026-em-coding-math.md`](./docs/clinic-roi-and-2026-em-coding-math.md) — Missed-call recovery math & 2026 Medicare non-facility `CPT 99213` ($95.19) vs. `CPT 99214` ($135.61) sizing guide

## Related Clinistry Health Open Resources

- **Clinistry Health Clinical Intelligence & Care OS:** [https://www.clinistryhealth.com](https://www.clinistryhealth.com?utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist)
- **Awesome Healthcare AI Receptionist 36-Task Benchmark:** [`rmrezai/awesome-ai-receptionist-healthcare`](https://github.com/rmrezai/awesome-ai-receptionist-healthcare)
- **Open Clinical Route Schemas & `llms.txt`:** [`rmrezai/clinistry-health-open-specs`](https://github.com/rmrezai/clinistry-health-open-specs)
- **ClinistrySleep Portal:** [https://www.clinistryhealth.com/sleep-medicine](https://www.clinistryhealth.com/sleep-medicine?utm_source=github&utm_medium=repo&utm_campaign=ai_medical_receptionist) · [LinkedIn Company Page](https://www.linkedin.com/company/clinistry-health)
- **Written Asynchronous Support:** `hello@clinistryhealth.com`

## License

Client widget loader, integration snippets, OpenAPI 3.1 schemas, and HL7 FHIR R4 examples in this repository are released under the [MIT License](./LICENSE). © 2026 Clinistry, LLC.
