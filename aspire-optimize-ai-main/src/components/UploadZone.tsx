import { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  accept: string;
  file: File | null;
  onFile: (f: File | null) => void;
  hint?: string;
}

export function UploadZone({ label, accept, file, onFile, hint }: Props) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <div className="mb-2 text-sm font-medium text-foreground">{label}</div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) onFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed bg-primary-soft/40 p-6 text-center transition",
          dragOver
            ? "border-primary bg-primary-soft"
            : "border-primary/40 hover:border-primary hover:bg-primary-soft/70",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
          }}
        />
        {file ? (
          <div className="flex items-center gap-2">
            <FileText className="size-5 text-primary" />
            <span className="text-sm font-medium">{file.name}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFile(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="ml-1 rounded-full p-1 hover:bg-background"
              aria-label="Remove file"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <>
            <Upload className="size-6 text-primary" />
            <div className="text-sm font-medium text-foreground">
              Drag & drop or <span className="text-primary underline">browse</span>
            </div>
            {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
          </>
        )}
      </div>
    </div>
  );
}
