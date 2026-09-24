import React from "react";
import { StepCard, Checkbox } from "./FormUI";

export function DeclarationConsentSection({ consents, toggleConsent, consentError }) {
  return (
    <StepCard stepNumber={4} title="Declaration & Consent" description="Please review and accept the following to proceed." panelSize="consent"
    >
      <div className="flex flex-col gap-4">
        <Checkbox checked={consents[0]} onChange={() => toggleConsent(0)} error={!!consentError}>I confirm that the information provided above is accurate and true to the best of my knowledge.</Checkbox>
        <Checkbox checked={consents[1]} onChange={() => toggleConsent(1)} error={!!consentError}>I have read and agree to the <span className="text-[#2563EB]">Terms &amp; Conditions</span> of the program.</Checkbox>
        <Checkbox checked={consents[2]} onChange={() => toggleConsent(2)} error={!!consentError}>I consent to the collection and processing of my data as per the <span className="text-[#2563EB]">Privacy Policy</span>.</Checkbox>
        {consentError && <p className="font-inter font-normal text-[12px] leading-4 text-[#DC2626]">{consentError}</p>}
      </div>
    </StepCard>
  );
}
