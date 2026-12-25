# 60-Second Zero-IT Clinic Phone Activation (`*71` / `*92` Carrier Matrix)

Keep your clinic's published main phone number and existing carrier. Forward only unanswered or busy/overflow calls to your dedicated HIPAA-BAA **Clinistry AI Receptionist (Aura Voice MD)** line — or test immediately against the 24/7 automated demo line **`+1 (910) 983-2572`** ([live browser sandbox](https://www.clinistryhealth.com/ai-receptionist?utm_source=github&utm_medium=telephony_guide&utm_campaign=ai_medical_receptionist)).

| Carrier / Clinic VoIP System | No-Answer Forward (3–4 Rings) | Busy / Multi-Line Overflow | After-Hours All Calls | Cancel / Revert |
| :--- | :--- | :--- | :--- | :--- |
| **Spectrum Business Voice** | `*71` + 10-digit Aura # | `*92` + 10-digit Aura # | `*72` + 10-digit Aura # | `*73` |
| **Comcast Business VoiceEdge** | `*71` + 10-digit Aura # | `*90` + 10-digit Aura # | `*72` + 10-digit Aura # | `*73` |
| **AT&T Business Landline / IP** | `*92` + 10-digit Aura # | `*90` + 10-digit Aura # | `*72` + 10-digit Aura # | `*73` / `*93` |
| **Verizon Business** | `*71` + 10-digit Aura # | `*90` + 10-digit Aura # | `*72` + 10-digit Aura # | `*73` |
| **RingCentral Admin** | Phone System → Call Handling → Unanswered → External # | Call Handling → Busy → External # | After Hours → Unconditional Forward | Toggle Off in Admin |
| **Nextiva Voice Portal** | Users/Hunt Group → Forwarding → Call Forward No Answer (`*92`) | Call Forward Busy (`*90`) | Call Forward Always (`*72`) | `*73` / `*93` |
| **Zoom Phone** | Call Queues → Overflow → Forward to External Contact | Max Wait Time → External Aura # | Closed Hours → External Aura # | Toggle Off in Queue |
| **8x8 Work for Healthcare** | Auto Attendant / Ring Group → No Answer → External Number | Busy → External Number | After Hours Menu → External Number | Toggle Off |
| **Vonage Business** | `*71` + 10-digit Aura # | `*90` + 10-digit Aura # | `*72` + 10-digit Aura # | `*73` |
| **Twilio Elastic SIP / Programmable Voice** | `<Dial timeout="18">` fallback to Aura Voice webhook | Queue overflow TwiML POST | Direct `/api/voice-inbound` POST | Update TwiML URL |
