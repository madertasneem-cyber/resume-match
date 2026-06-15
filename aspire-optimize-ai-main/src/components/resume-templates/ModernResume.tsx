// // src/components/resume-templates/ModernResume.tsx

// import type { TemplateType } from "@/lib/templates";

// export interface ResumeData {
//   name: string;
//   contact: string;
//   sections: Array<{
//     title: string;
//     items: Array<{
//       heading: string;
//       subtext?: string;
//       description?: string;
//     }>;
//   }>;
// }

// export function ModernResume({ data }: { data: ResumeData }) {
//   return (
//     <div className="modern-resume">
//       {/* Modern styling with color accents */}
//     </div>
//   );
// }






// src/components/resume-templates/ModernResume.tsx

// import ReactMarkdown from "react-markdown";

// export function ModernResume({
//   markdown,
// }: {
//   markdown: string;
// }) {
//   return (
//     <div className="mx-auto max-w-[800px] border-l-4 border-blue-500 bg-white p-8">
//       <div className="prose max-w-none">
//         <ReactMarkdown>
//           {markdown}
//         </ReactMarkdown>
//       </div>
//     </div>
//   );
// }





// ModernResume.tsx

import ReactMarkdown from "react-markdown";

export function ModernResume({
  markdown,
}: {
  markdown: string;
}) {
  return (
    <div
      className="
        mx-auto
        max-w-[850px]
        bg-white
        p-8
        text-gray-800
        font-sans
      "
      style={{
        fontFamily: "Helvetica, Arial, sans-serif",
      }}
    >
      <div className="modern-template">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </div>
  );
}