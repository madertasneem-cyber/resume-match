// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useServerFn } from "@tanstack/react-start";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import { useState } from "react";
// import { generateResume, getProfile } from "@/lib/resume.functions";
// import { extractTextFromFile } from "@/lib/file-parsing";
// import { downloadResumePdf, downloadResumeDocx } from "@/lib/export";
// import { UploadZone } from "@/components/UploadZone";
// import { ATSBadge } from "@/components/ATSBadge";
// import { MarkdownResume } from "@/components/MarkdownResume";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Loader2, Wand2, Download, FileText, AlertCircle, Crown } from "lucide-react";
// import { toast } from "sonner";

// export const Route = createFileRoute("/_authenticated/app")({
//   head: () => ({ meta: [{ title: "Optimize Resume — ResuMatch" }] }),
//   component: AppPage,
// });

// function AppPage() {
//   const generate = useServerFn(generateResume);
//   const fetchProfile = useServerFn(getProfile);
//   const [resumeFile, setResumeFile] = useState<File | null>(null);
//   const [jdFile, setJdFile] = useState<File | null>(null);
//   const [jdText, setJdText] = useState("");
//   const [result, setResult] = useState<{ markdown: string; atsScore: number | null; jobTitle: string | null } | null>(null);
//   const [limitHit, setLimitHit] = useState(false);

//   const { data: profileData } = useQuery({
//     queryKey: ["profile"],
//     queryFn: () => fetchProfile(),
//   });
//   const profile = profileData?.profile;

//   const mutation = useMutation({
//     mutationFn: async () => {
//       if (!resumeFile) throw new Error("Please upload your resume.");
//       const resumeText = await extractTextFromFile(resumeFile);
//       if (resumeText.length < 50) throw new Error("Couldn't read enough text from your resume. Try a different file.");

//       let jobDescription = jdText.trim();
//       if (!jobDescription && jdFile) {
//         jobDescription = await extractTextFromFile(jdFile);
//       }
//       if (!jobDescription || jobDescription.length < 30) {
//         throw new Error("Please provide a job description (paste or upload).");
//       }

//       const res = await generate({ data: { resumeText, jobDescription } });
//       return res;
//     },
//     onSuccess: (res) => {
//       if ("error" in res) {
//         if (res.error === "limit") {
//           setLimitHit(true);
//           toast.error(res.message);
//         } else {
//           toast.error(res.message);
//         }
//         return;
//       }
//       setResult({ markdown: res.optimizedResume, atsScore: res.atsScore, jobTitle: res.jobTitle });
//       toast.success("Resume optimized!");
//     },
//     onError: (err: Error) => toast.error(err.message),
//   });

//   const free = profile?.plan === "free";
//   const used = profile?.generations_used ?? 0;

//   return (
//     <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
//       <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
//         <div>
//           <h1 className="font-display text-3xl font-bold md:text-4xl">Optimize your resume</h1>
//           <p className="text-sm text-muted-foreground">Upload your resume and a job description — we'll tailor it for you.</p>
//         </div>
//         {profile && (
//           <div className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
//             <span className="font-semibold capitalize text-foreground">{profile.plan}</span> plan
//             {free && <> · {Math.max(0, 3 - used)} of 3 generations left</>}
//           </div>
//         )}
//       </div>

//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* Left: inputs */}
//         <div className="space-y-5 rounded-2xl border border-border bg-card p-6">
//           <UploadZone
//             label="Your resume"
//             accept=".pdf,.docx,.txt"
//             file={resumeFile}
//             onFile={setResumeFile}
//             hint="PDF or DOCX, up to 10MB"
//           />

//           <div>
//             <div className="mb-2 text-sm font-medium text-foreground">Job description</div>
//             <Tabs defaultValue="paste">
//               <TabsList>
//                 <TabsTrigger value="paste">Paste text</TabsTrigger>
//                 <TabsTrigger value="upload">Upload file</TabsTrigger>
//               </TabsList>
//               <TabsContent value="paste" className="mt-3">
//                 <Textarea
//                   value={jdText}
//                   onChange={(e) => setJdText(e.target.value)}
//                   placeholder="Paste the full job description here..."
//                   className="min-h-[180px]"
//                 />
//               </TabsContent>
//               <TabsContent value="upload" className="mt-3">
//                 <UploadZone
//                   label=""
//                   accept=".pdf,.docx,.txt"
//                   file={jdFile}
//                   onFile={setJdFile}
//                   hint="PDF, DOCX, or TXT"
//                 />
//               </TabsContent>
//             </Tabs>
//           </div>

//           <Button
//             size="lg"
//             className="w-full gap-2"
//             onClick={() => mutation.mutate()}
//             disabled={mutation.isPending}
//           >
//             {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Wand2 className="size-4" />}
//             Generate Optimized Resume
//           </Button>

//           {limitHit && (
//             <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary-soft p-4 text-sm">
//               <Crown className="mt-0.5 size-5 text-primary" />
//               <div className="flex-1">
//                 <div className="font-semibold">You've used all 3 free generations this month.</div>
//                 <p className="text-muted-foreground">Upgrade to Pro for unlimited tailoring, DOCX exports, and version history.</p>
//                 <Link to="/pricing">
//                   <Button size="sm" className="mt-3">View plans</Button>
//                 </Link>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Right: preview */}
//         <div className="rounded-2xl border border-border bg-card p-6">
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               <FileText className="size-5 text-primary" />
//               <span className="font-semibold">Optimized resume</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <ATSBadge score={result?.atsScore ?? null} />
//             </div>
//           </div>

//           {result ? (
//             <>
//               <div className="max-h-[60vh] overflow-auto rounded-lg border border-border bg-background p-6 shadow-inner">
//                 <MarkdownResume markdown={result.markdown} />
//               </div>
//               <div className="mt-4 flex flex-wrap gap-2">
//                 <Button onClick={() => downloadResumePdf(result.markdown)} className="gap-2">
//                   <Download className="size-4" /> Download PDF
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     if (free) {
//                       toast.error("DOCX export is a Pro feature.");
//                       return;
//                     }
//                     downloadResumeDocx(result.markdown);
//                   }}
//                   className="gap-2"
//                 >
//                   <Download className="size-4" /> Download DOCX {free && <span className="text-xs text-muted-foreground">(Pro)</span>}
//                 </Button>
//               </div>
//             </>
//           ) : (
//             <div className="grid h-[60vh] place-items-center rounded-lg border border-dashed border-border bg-primary-soft/20 text-center">
//               <div className="max-w-sm px-6">
//                 <AlertCircle className="mx-auto size-8 text-primary" />
//                 <div className="mt-3 font-display text-xl font-semibold">Your optimized resume will appear here</div>
//                 <p className="mt-1 text-sm text-muted-foreground">Add your resume and a job description, then hit generate.</p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }






// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import { useServerFn } from "@tanstack/react-start";
// import { useState } from "react";
// import { getProfile } from "@/lib/resume.functions";
// import { generateResumeFromBackend, downloadDocxFromBackend } from "@/lib/api";
// import { downloadResumePdf } from "@/lib/export";
// import { UploadZone } from "@/components/UploadZone";
// import { ATSBadge } from "@/components/ATSBadge";
// import { MarkdownResume } from "@/components/MarkdownResume";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Loader2, Wand2, Download, FileText, AlertCircle, Crown } from "lucide-react";
// import { toast } from "sonner";

// export const Route = createFileRoute("/_authenticated/app")({
//   head: () => ({ meta: [{ title: "Optimize Resume — ResuMatch" }] }),
//   component: AppPage,
// });

// function AppPage() {
//   const fetchProfile = useServerFn(getProfile);
//   const [resumeFile, setResumeFile] = useState<File | null>(null);
//   const [jdFile, setJdFile] = useState<File | null>(null);
//   const [jdText, setJdText] = useState("");
//   const [result, setResult] = useState<{
//     markdown: string;
//     atsScore: number | null;
//     jobTitle: string | null;
//   } | null>(null);
//   const [limitHit, setLimitHit] = useState(false);

//   const { data: profileData } = useQuery({
//     queryKey: ["profile"],
//     queryFn: () => fetchProfile(),
//   });
//   const profile = profileData?.profile;

//   const mutation = useMutation({
//     mutationFn: async () => {
//       // Validate inputs
//       if (!resumeFile) throw new Error("Please upload your resume.");

//       const jobDescription = jdText.trim();
//       if (!jobDescription && !jdFile) {
//         throw new Error("Please provide a job description.");
//       }

//       // Call your Express backend
//       const res = await generateResumeFromBackend(
//         resumeFile,
//         jobDescription,
//         jdFile
//       );

//       return res;
//     },
//     onSuccess: (res) => {
//       if (!res.success) {
//         toast.error("Something went wrong generating your resume.");
//         return;
//       }

//       // Parse ATS score and job title from markdown if present
//       const raw = res.resume;
//       const atsMatch = raw.match(/---ATS_SCORE---\s*\n?(\d+)/);
//       const titleMatch = raw.match(/---JOB_TITLE---\s*\n?(.+)/);
//       const atsScore = atsMatch
//         ? Math.max(0, Math.min(100, parseInt(atsMatch[1], 10)))
//         : null;
//       const jobTitle = titleMatch
//         ? titleMatch[1].trim().slice(0, 80)
//         : null;
//       const markdown = raw.split("---ATS_SCORE---")[0].trim();

//       setResult({ markdown, atsScore, jobTitle });
//       toast.success("Resume optimized!");
//     },
//     onError: (err: Error) => toast.error(err.message),
//   });

//   const free = profile?.plan === "free";
//   const used = profile?.generations_used ?? 0;

//   return (
//     <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
//       <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
//         <div>
//           <h1 className="font-display text-3xl font-bold md:text-4xl">
//             Optimize your resume
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Upload your resume and a job description — we'll tailor it for you.
//           </p>
//         </div>
//         {profile && (
//           <div className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
//             <span className="font-semibold capitalize text-foreground">
//               {profile.plan}
//             </span>{" "}
//             plan
//             {free && <> · {Math.max(0, 3 - used)} of 3 generations left</>}
//           </div>
//         )}
//       </div>

//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* Left: inputs */}
//         <div className="space-y-5 rounded-2xl border border-border bg-card p-6">
//           <UploadZone
//             label="Your resume"
//             accept=".pdf,.docx,.txt"
//             file={resumeFile}
//             onFile={setResumeFile}
//             hint="PDF or DOCX, up to 10MB"
//           />

//           <div>
//             <div className="mb-2 text-sm font-medium text-foreground">
//               Job description
//             </div>
//             <Tabs defaultValue="paste">
//               <TabsList>
//                 <TabsTrigger value="paste">Paste text</TabsTrigger>
//                 <TabsTrigger value="upload">Upload file</TabsTrigger>
//               </TabsList>
//               <TabsContent value="paste" className="mt-3">
//                 <Textarea
//                   value={jdText}
//                   onChange={(e) => setJdText(e.target.value)}
//                   placeholder="Paste the full job description here..."
//                   className="min-h-[180px]"
//                 />
//               </TabsContent>
//               <TabsContent value="upload" className="mt-3">
//                 <UploadZone
//                   label=""
//                   accept=".pdf,.docx,.txt"
//                   file={jdFile}
//                   onFile={setJdFile}
//                   hint="PDF, DOCX, or TXT"
//                 />
//               </TabsContent>
//             </Tabs>
//           </div>

//           {/* GENERATE BUTTON — connected to backend */}
//           <Button
//             size="lg"
//             className="w-full gap-2"
//             onClick={() => mutation.mutate()}
//             disabled={mutation.isPending}
//           >
//             {mutation.isPending ? (
//               <Loader2 className="size-4 animate-spin" />
//             ) : (
//               <Wand2 className="size-4" />
//             )}
//             {mutation.isPending ? "Generating..." : "Generate Optimized Resume"}
//           </Button>

//           {limitHit && (
//             <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary-soft p-4 text-sm">
//               <Crown className="mt-0.5 size-5 text-primary" />
//               <div className="flex-1">
//                 <div className="font-semibold">
//                   You've used all 3 free generations this month.
//                 </div>
//                 <p className="text-muted-foreground">
//                   Upgrade to Pro for unlimited tailoring, DOCX exports, and
//                   version history.
//                 </p>
//                 <Link to="/pricing">
//                   <Button size="sm" className="mt-3">
//                     View plans
//                   </Button>
//                 </Link>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Right: preview */}
//         <div className="rounded-2xl border border-border bg-card p-6">
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               <FileText className="size-5 text-primary" />
//               <span className="font-semibold">Optimized resume</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <ATSBadge score={result?.atsScore ?? null} />
//             </div>
//           </div>

//           {result ? (
//             <>
//               <div className="max-h-[60vh] overflow-auto rounded-lg border border-border bg-background p-6 shadow-inner">
//                 <MarkdownResume markdown={result.markdown} />
//               </div>
//               <div className="mt-4 flex flex-wrap gap-2">
//                 <Button
//                   onClick={() => downloadResumePdf(result.markdown)}
//                   className="gap-2"
//                 >
//                   <Download className="size-4" /> Download PDF
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     if (free) {
//                       toast.error("DOCX export is a Pro feature.");
//                       return;
//                     }
//                     downloadDocxFromBackend(result.markdown);
//                   }}
//                   className="gap-2"
//                 >
//                   <Download className="size-4" /> Download DOCX{" "}
//                   {free && (
//                     <span className="text-xs text-muted-foreground">
//                       (Pro)
//                     </span>
//                   )}
//                 </Button>
//               </div>
//             </>
//           ) : (
//             <div className="grid h-[60vh] place-items-center rounded-lg border border-dashed border-border bg-primary-soft/20 text-center">
//               <div className="max-w-sm px-6">
//                 <AlertCircle className="mx-auto size-8 text-primary" />
//                 <div className="mt-3 font-display text-xl font-semibold">
//                   Your optimized resume will appear here
//                 </div>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Add your resume and a job description, then hit generate.
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useMutation } from "@tanstack/react-query";
// import { useState } from "react";
// import { generateResumeApi } from "@/lib/resume.functions";
// import { downloadResumePdf } from "@/lib/export";
// import { UploadZone } from "@/components/UploadZone";
// import { ATSBadge } from "@/components/ATSBadge";
// import { MarkdownResume } from "@/components/MarkdownResume";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Loader2, Wand2, Download, FileText, AlertCircle } from "lucide-react";
// import { toast } from "sonner";

// export const Route = createFileRoute("/_authenticated/app")({
//   head: () => ({ meta: [{ title: "Optimize Resume — ResuMatch" }] }),
//   component: AppPage,
// });

// function AppPage() {
//   const [resumeFile, setResumeFile] = useState<File | null>(null);
//   const [jdFile, setJdFile] = useState<File | null>(null);
//   const [jdText, setJdText] = useState("");
//   const [result, setResult] = useState<{
//     markdown: string;
//     atsScore: number | null;
//     jobTitle: string | null;
//   } | null>(null);

//   const mutation = useMutation({
//     mutationFn: async () => {
//       if (!resumeFile) throw new Error("Please upload your resume.");
//       const jobDescription = jdText.trim();
//       if (!jobDescription && !jdFile) {
//         throw new Error("Please provide a job description.");
//       }

//       const formData = new FormData();
//       formData.append("resume", resumeFile);
//       if (jdFile) formData.append("jobDescFile", jdFile);
//       if (jobDescription) formData.append("jobDescText", jobDescription);

//       const res = await generateResumeApi(formData);
//       return res;
//     },
//     onSuccess: (res) => {
//       if (!res.success) {
//         toast.error(res.error || "Something went wrong generating your resume.");
//         return;
//       }
//       setResult({
//         markdown: res.resume,
//         atsScore: res.atsScore,
//         jobTitle: res.jobTitle,
//       });
//       toast.success("Resume optimized!");
//     },
//     onError: (err: Error) => toast.error(err.message),
//   });

//   return (
//     <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
//       <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
//         <div>
//           <h1 className="font-display text-3xl font-bold md:text-4xl">
//             Optimize your resume
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Upload your resume and a job description — we'll tailor it for you.
//           </p>
//         </div>
//       </div>

//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* Left: inputs */}
//         <div className="space-y-5 rounded-2xl border border-border bg-card p-6">
//           <UploadZone
//             label="Your resume"
//             accept=".pdf,.docx,.txt"
//             file={resumeFile}
//             onFile={setResumeFile}
//             hint="PDF or DOCX, up to 10MB"
//           />

//           <div>
//             <div className="mb-2 text-sm font-medium text-foreground">
//               Job description
//             </div>
//             <Tabs defaultValue="paste">
//               <TabsList>
//                 <TabsTrigger value="paste">Paste text</TabsTrigger>
//                 <TabsTrigger value="upload">Upload file</TabsTrigger>
//               </TabsList>
//               <TabsContent value="paste" className="mt-3">
//                 <Textarea
//                   value={jdText}
//                   onChange={(e) => setJdText(e.target.value)}
//                   placeholder="Paste the full job description here..."
//                   className="min-h-[180px]"
//                 />
//               </TabsContent>
//               <TabsContent value="upload" className="mt-3">
//                 <UploadZone
//                   label=""
//                   accept=".pdf,.docx,.txt"
//                   file={jdFile}
//                   onFile={setJdFile}
//                   hint="PDF, DOCX, or TXT"
//                 />
//               </TabsContent>
//             </Tabs>
//           </div>

//           <Button
//             size="lg"
//             className="w-full gap-2"
//             onClick={() => mutation.mutate()}
//             disabled={mutation.isPending}
//           >
//             {mutation.isPending ? (
//               <Loader2 className="size-4 animate-spin" />
//             ) : (
//               <Wand2 className="size-4" />
//             )}
//             {mutation.isPending ? "Generating..." : "Generate Optimized Resume"}
//           </Button>
//         </div>

//         {/* Right: preview */}
//         <div className="rounded-2xl border border-border bg-card p-6">
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               <FileText className="size-5 text-primary" />
//               <span className="font-semibold">Optimized resume</span>
//             </div>
//             <ATSBadge score={result?.atsScore ?? null} />
//           </div>

//           {result ? (
//             <>
//               <div className="max-h-[60vh] overflow-auto rounded-lg border border-border bg-background p-6 shadow-inner">
//                 <MarkdownResume markdown={result.markdown} />
//               </div>
//               <div className="mt-4 flex flex-wrap gap-2">
//                 <Button
//                   onClick={() => downloadResumePdf(result.markdown, "resume.pdf")}
//                   className="gap-2"
//                 >
//                   <Download className="size-4" /> Download PDF
//                 </Button>
//               </div>
//             </>
//           ) : (
//             <div className="grid h-[60vh] place-items-center rounded-lg border border-dashed border-border bg-primary-soft/20 text-center">
//               <div className="max-w-sm px-6">
//                 <AlertCircle className="mx-auto size-8 text-primary" />
//                 <div className="mt-3 font-display text-xl font-semibold">
//                   Your optimized resume will appear here
//                 </div>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Add your resume and a job description, then hit generate.
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { generateResumeApi } from "@/lib/resume.functions";
import { UploadZone } from "@/components/UploadZone";
import { ATSBadge } from "@/components/ATSBadge";
import { MarkdownResume } from "@/components/MarkdownResume";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Loader2, Wand2, Download, FileText, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { downloadResumePdf, downloadResumeDocx } from "@/lib/export";
import { TemplateSelector } from "@/components/resume-templates/TemplateSelector";
import type { TemplateType } from "@/lib/templates";
import { ResumeRenderer } from "@/components/resume-templates/ResumeRenderer";
import { exportResumePdf } from "@/lib/exportPdf";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({ meta: [{ title: "Optimize Resume — ResuMatch" }] }),
  component: AppPage,
});

const STORAGE_KEY = "resumatch_optimizer_state";

function AppPage() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jdFile, setJdFile] = useState<File | null>(null);

  // Load jdText and result from localStorage on mount
  const [jdText, setJdText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).jdText ?? "" : "";
    } catch { return ""; }
  });

  const [result, setResult] = useState<{
    markdown: string;
    atsScore: number | null;
    jobTitle: string | null;
  } | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).result ?? null : null;
    } catch { return null; }
  });

  // Save jdText and result to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ jdText, result }));
    } catch {}
  }, [jdText, result]);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!resumeFile) throw new Error("Please upload your resume.");
      const jobDescription = jdText.trim();
      if (!jobDescription && !jdFile) {
        throw new Error("Please provide a job description.");
      }

      const formData = new FormData();
      formData.append("resume", resumeFile);
      if (jdFile) formData.append("jobDescFile", jdFile);
      if (jobDescription) formData.append("jobDescText", jobDescription);

      const res = await generateResumeApi(formData);
      return res;
    },
    onSuccess: (res) => {
      if (!res.success) {
        toast.error(res.error || "Something went wrong generating your resume.");
        return;
      }
      setResult({
        markdown: res.resume,
        atsScore: res.atsScore,
        jobTitle: res.jobTitle,
      });
      toast.success("Resume optimized!");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("modern");

  const handleClear = () => {
    setResumeFile(null);
    setJdFile(null);
    setJdText("");
    setResult(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">
            Optimize your resume
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload your resume and a job description — we'll tailor it for you.
          </p>
        </div>
        {result && (
          <Button variant="outline" size="sm" onClick={handleClear}>
            Clear & Start Over
          </Button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: inputs */}
        <div className="space-y-5 rounded-2xl border border-border bg-card p-6">
          <UploadZone
            label="Your resume"
            accept=".pdf,.docx,.txt"
            file={resumeFile}
            onFile={setResumeFile}
            hint="PDF or DOCX, up to 10MB"
          />

          <div>
            <div className="mb-2 text-sm font-medium text-foreground">
              Job description
            </div>
            <Tabs defaultValue="paste">
              <TabsList>
                <TabsTrigger value="paste">Paste text</TabsTrigger>
                <TabsTrigger value="upload">Upload file</TabsTrigger>
              </TabsList>
              <TabsContent value="paste" className="mt-3">
                <Textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste the full job description here..."
                  className="min-h-[180px]"
                />
              </TabsContent>
              <TabsContent value="upload" className="mt-3">
                <UploadZone
                  label=""
                  accept=".pdf,.docx,.txt"
                  file={jdFile}
                  onFile={setJdFile}
                  hint="PDF, DOCX, or TXT"
                />
              </TabsContent>
            </Tabs>
          </div>

          <TemplateSelector selected={selectedTemplate} onChange={setSelectedTemplate} />
          <Button
            size="lg"
            className="w-full gap-2"
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Wand2 className="size-4" />
            )}
            {mutation.isPending ? "Generating..." : "Generate Optimized Resume"}
          </Button>
        </div>

        {/* Right: preview */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="size-5 text-primary" />
              <span className="font-semibold">Optimized resume</span>
            </div>
            <ATSBadge score={result?.atsScore ?? null} />
          </div>

          {result ? (
            <>
              {/* <div className="max-h-[67vh] overflow-auto rounded-lg border border-border bg-background p-6 shadow-inner">
                <MarkdownResume
                  markdown={result.markdown}
                  template={selectedTemplate}
                />
              </div> */}

              <div className="max-h-[75vh] overflow-auto rounded-lg border border-border bg-background p-6 shadow-inner">
                <div id="resume-preview" className="bg-white">
                  <MarkdownResume
                    markdown={result.markdown}
                    template={selectedTemplate}
                  />
                </div>
              </div>              


              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  onClick={() => downloadResumePdf(result.markdown, selectedTemplate, "resume.pdf")}
                  className="gap-2"
                >
                {/* <Button
                  onClick={() =>
                    exportResumePdf(
                      "resume-preview",
                      "resume.pdf"
                    )
                  }
                > */}
                  <Download className="size-4" /> Download PDF
                </Button>
              </div>
            </>
          ) : (
            <div className="grid h-[60vh] place-items-center rounded-lg border border-dashed border-border bg-primary-soft/20 text-center">
              <div className="max-w-sm px-6">
                <AlertCircle className="mx-auto size-8 text-primary" />
                <div className="mt-3 font-display text-xl font-semibold">
                  Your optimized resume will appear here
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add your resume and a job description, then hit generate.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}