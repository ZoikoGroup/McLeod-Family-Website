import {
  ReportSuspiciousActivityHeroSection,
  ImmediateRiskProtectFundsSection,
  IdentifyAndConditionalIntakeSection,
  WhatHappensNextCommonQuestionsSection,
} from "@/components/report-suspicious-activity";

export default function ReportSuspiciousActivityPage() {
  return (
    <main>
      <ReportSuspiciousActivityHeroSection />
      <ImmediateRiskProtectFundsSection />
      <IdentifyAndConditionalIntakeSection />
      <WhatHappensNextCommonQuestionsSection />
    </main>
  );
}
