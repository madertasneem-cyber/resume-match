// import { useMemo } from "react";

// function renderInline(text: string) {
//   // bold then italic
//   const parts: Array<string | { bold?: boolean; italic?: boolean; text: string }> = [];
//   const boldSplit = text.split(/\*\*(.+?)\*\*/g);
//   boldSplit.forEach((seg, i) => {
//     if (i % 2 === 1) parts.push({ bold: true, text: seg });
//     else parts.push(seg);
//   });
//   return parts.map((p, i) =>
//     typeof p === "string" ? (
//       <span key={i}>{p}</span>
//     ) : (
//       <strong key={i}>{p.text}</strong>
//     ),
//   );
// }

// export function MarkdownResume({ markdown }: { markdown: string }) {
//   const blocks = useMemo(() => {
//     const lines = markdown.split("\n");
//     const out: React.ReactNode[] = [];
//     let listBuffer: string[] = [];
//     const flushList = () => {
//       if (listBuffer.length) {
//         out.push(
//           <ul key={`ul-${out.length}`}>
//             {listBuffer.map((l, i) => (
//               <li key={i}>{renderInline(l)}</li>
//             ))}
//           </ul>,
//         );
//         listBuffer = [];
//       }
//     };
//     lines.forEach((raw, idx) => {
//       const line = raw.replace(/\r/g, "");
//       if (/^#\s+/.test(line)) {
//         flushList();
//         out.push(<h1 key={idx}>{renderInline(line.replace(/^#\s+/, ""))}</h1>);
//       } else if (/^##\s+/.test(line)) {
//         flushList();
//         out.push(<h2 key={idx}>{renderInline(line.replace(/^##\s+/, ""))}</h2>);
//       } else if (/^###\s+/.test(line)) {
//         flushList();
//         out.push(<h3 key={idx}>{renderInline(line.replace(/^###\s+/, ""))}</h3>);
//       } else if (/^[-*]\s+/.test(line)) {
//         listBuffer.push(line.replace(/^[-*]\s+/, ""));
//       } else if (line.trim() === "") {
//         flushList();
//       } else {
//         flushList();
//         out.push(<p key={idx}>{renderInline(line)}</p>);
//       }
//     });
//     flushList();
//     return out;
//   }, [markdown]);

//   return <div className="prose-resume">{blocks}</div>;
// }


import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { TemplateType } from "@/lib/templates";

export function MarkdownResume({
  markdown,
  template = "modern",
}: {
  markdown: string;
  template?: TemplateType;
}) {
  return (
    <div className={`prose-resume resume-template-${template}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
