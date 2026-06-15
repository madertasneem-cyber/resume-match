export type TemplateType = 'modern' | 'professional' | 'minimal';

export const TEMPLATES: Record<TemplateType, {
  name: string;
  description: string;
  className: string;
}> = {
  modern: {
    name: 'Modern',
    description: 'Clean, contemporary layout with color accents',
    className: 'resume-template-modern',
  },
  professional: {
    name: 'Professional',
    description: 'Classic, formal layout for corporate roles',
    className: 'resume-template-professional',
  },
  minimal: {
    name: 'Minimal',
    description: 'Minimalist design, focus on content',
    className: 'resume-template-minimal',
  },
};