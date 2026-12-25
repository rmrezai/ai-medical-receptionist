"use client";
import Script from "next/script";

export interface ClinistryAiReceptionistProps {
  clinicName?: string;
  specialty?: string;
  stateCode?: string;
  buttonLabel?: string;
}

export function ClinistryAiReceptionistWidget({
  clinicName = "Coastal Family & Sleep Medicine",
  specialty = "family_medicine",
  stateCode = "NC",
  buttonLabel = "Talk to AI Receptionist",
}: ClinistryAiReceptionistProps) {
  return (
    <Script
      id="clinistry-ai-receptionist-widget"
      src="https://rmrezai.github.io/ai-receptionist/aura-voice-widget.js"
      strategy="afterInteractive"
      data-business={clinicName}
      data-specialty={specialty}
      data-state={stateCode}
      data-label={buttonLabel}
    />
  );
}
