// // src/components/resume-templates/ProfessionalResume.tsx

// import ReactMarkdown from "react-markdown";

// export function ProfessionalResume({
//   markdown,
// }: {
//   markdown: string;
// }) {
//   return (
//     <div className="mx-auto max-w-[800px] bg-white p-8 text-black">
//       <div className="prose prose-sm max-w-none">
//         <ReactMarkdown>
//           {markdown}
//         </ReactMarkdown>
//       </div>
//     </div>
//   );
// }





import ReactMarkdown from "react-markdown";

export function ProfessionalResume({
  markdown,
}: {
  markdown: string;
}) {
  return (
    <div className="mx-auto max-w-[850px] bg-white p-10 shadow-lg">
      <div className="border-b-4 border-slate-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Professional Resume
        </h1>
      </div>

      <div className="prose prose-slate max-w-none">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </div>
  );
}