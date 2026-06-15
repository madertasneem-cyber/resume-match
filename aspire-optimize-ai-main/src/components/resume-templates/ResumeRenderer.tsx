// src/components/resume-templates/ResumeRenderer.tsx

import { TemplateType } from "@/lib/templates";

import { ModernResume } from "./ModernResume";
import { ProfessionalResume } from "./ProfessionalResume";
import { MinimalResume } from "./MinimalResume";

export function ResumeRenderer({
  markdown,
  template,
}: {
  markdown: string;
  template: TemplateType;
}) {
  switch (template) {
    case "modern":
      return (
        <ModernResume
          markdown={markdown}
        />
      );

    case "minimal":
      return (
        <MinimalResume
          markdown={markdown}
        />
      );

    case "professional":
    default:
      return (
        <ProfessionalResume
          markdown={markdown}
        />
      );
  }
}