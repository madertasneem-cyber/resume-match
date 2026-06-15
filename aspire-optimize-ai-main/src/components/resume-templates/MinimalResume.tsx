// src/components/resume-templates/MinimalResume.tsx

import ReactMarkdown from "react-markdown";

export function MinimalResume({
  markdown,
}: {
  markdown: string;
}) {
  return (
    <div className="mx-auto max-w-[800px] bg-white p-10 text-black">
      <div className="prose prose-neutral max-w-none">
        <ReactMarkdown>
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
}