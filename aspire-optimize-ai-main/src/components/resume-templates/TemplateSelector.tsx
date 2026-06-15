// // src/components/resume-templates/TemplateSelector.tsx
// import { TemplateType, TEMPLATES } from '@/lib/templates';

// export function TemplateSelector({
//   selected,
//   onChange,
// }: {
//   selected: TemplateType;
//   onChange: (template: TemplateType) => void;
// }) {
//   return (
//     <div className="flex gap-4">
//       {(Object.entries(TEMPLATES) as Array<[
//         TemplateType,
//         (typeof TEMPLATES)[TemplateType]
//       ]>).map(([key, template]) => (
//         <button
//           key={key}
//           onClick={() => onChange(key)}
//           className={selected === key ? 'selected' : ''}
//         >
//           {template.name}
//           <p>{template.description}</p>
//         </button>
//       ))}
//     </div>
//   );
// }






// src/components/resume-templates/TemplateSelector.tsx

import { Check } from "lucide-react";
import { TemplateType, TEMPLATES } from "@/lib/templates";

export function TemplateSelector({
  selected,
  onChange,
}: {
  selected: TemplateType;
  onChange: (template: TemplateType) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-semibold text-sm">
          Choose Resume Template
        </h3>

        <p className="text-xs text-muted-foreground">
          Select a design for preview and PDF export
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {(Object.entries(TEMPLATES) as Array<
          [TemplateType, (typeof TEMPLATES)[TemplateType]]
        >).map(([key, template]) => (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            className={`
              relative rounded-xl border p-3 text-left transition-all
              ${
                selected === key
                  ? "border-primary bg-primary/10 ring-2 ring-primary"
                  : "hover:border-primary/50"
              }
            `}
          >
            {selected === key && (
              <Check className="absolute right-2 top-2 h-4 w-4 text-primary" />
            )}

            {/* fake preview */}
            <div className="mb-3 h-20 rounded border bg-white p-2">
              <div className="mb-1 h-2 w-1/2 rounded bg-gray-300" />
              <div className="mb-1 h-1.5 w-full rounded bg-gray-200" />
              <div className="mb-1 h-1.5 w-4/5 rounded bg-gray-200" />
              <div className="h-1.5 w-3/5 rounded bg-gray-200" />
            </div>

            <div className="font-medium text-sm">
              {template.name}
            </div>

            <div className="mt-1 text-xs text-muted-foreground">
              {template.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}