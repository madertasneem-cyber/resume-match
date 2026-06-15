// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useServerFn } from "@tanstack/react-start";
// import { useQuery } from "@tanstack/react-query";
// import { useState } from "react";
// import { getResumeHistory } from "@/lib/resume.functions";
// import { ATSBadge } from "@/components/ATSBadge";
// import { MarkdownResume } from "@/components/MarkdownResume";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { FileText, Plus, Eye, Download } from "lucide-react";
// import { downloadResumePdf } from "@/lib/export";

// export const Route = createFileRoute("/_authenticated/dashboard")({
//   head: () => ({ meta: [{ title: "Dashboard — ResuMatch" }] }),
//   component: Dashboard,
// });

// function Dashboard() {
//   const fetchHistory = useServerFn(getResumeHistory);
//   const { data, isLoading } = useQuery({
//     queryKey: ["history"],
//     queryFn: () => fetchHistory(),
//   });
//   const [open, setOpen] = useState<null | { title: string; markdown: string }>(null);

//   const items = data?.items ?? [];

//   return (
//     <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
//       <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
//         <div>
//           <h1 className="font-display text-3xl font-bold md:text-4xl">Your resume history</h1>
//           <p className="text-sm text-muted-foreground">Every generation, saved and ready to revisit.</p>
//         </div>
//         <Link to="/app">
//           <Button className="gap-2"><Plus className="size-4" /> New generation</Button>
//         </Link>
//       </div>

//       {isLoading ? (
//         <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">Loading…</div>
//       ) : items.length === 0 ? (
//         <div className="rounded-2xl border border-dashed border-primary/40 bg-primary-soft/30 p-12 text-center">
//           <FileText className="mx-auto size-10 text-primary" />
//           <div className="mt-3 font-display text-xl font-semibold">No resumes yet</div>
//           <p className="mt-1 text-sm text-muted-foreground">Generate your first optimized resume to see it here.</p>
//           <Link to="/app">
//             <Button className="mt-5">Start optimizing</Button>
//           </Link>
//         </div>
//       ) : (
//         <div className="overflow-hidden rounded-2xl border border-border bg-card">
//           <table className="w-full text-sm">
//             <thead className="bg-primary-soft/40 text-left text-xs uppercase text-muted-foreground">
//               <tr>
//                 <th className="px-5 py-3">Job title</th>
//                 <th className="px-5 py-3">Date</th>
//                 <th className="px-5 py-3">ATS score</th>
//                 <th className="px-5 py-3"></th>
//               </tr>
//             </thead>
//             <tbody>
//               {items.map((it) => (
//                 <tr key={it.id} className="border-t border-border">
//                   <td className="px-5 py-3 font-medium">{it.job_title ?? "Untitled"}</td>
//                   <td className="px-5 py-3 text-muted-foreground">{new Date(it.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</td>
//                   <td className="px-5 py-3"><ATSBadge score={it.ats_score} /></td>
//                   <td className="px-5 py-3">
//                     <div className="flex justify-end gap-2">
//                       <Button size="sm" variant="outline" className="gap-1" onClick={() => setOpen({ title: it.job_title ?? "Resume", markdown: it.optimized_resume })}>
//                         <Eye className="size-3.5" /> View
//                       </Button>
//                       <Button size="sm" variant="ghost" className="gap-1" onClick={() => downloadResumePdf(it.optimized_resume, `${(it.job_title ?? "resume").replace(/\s+/g, "_")}.pdf`)}>
//                         <Download className="size-3.5" /> PDF
//                       </Button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
//         <DialogContent className="max-h-[85vh] max-w-3xl overflow-auto">
//           <DialogHeader>
//             <DialogTitle>{open?.title}</DialogTitle>
//           </DialogHeader>
//           {open && (
//             <div className="rounded-lg border border-border bg-background p-6">
//               <MarkdownResume markdown={open.markdown} />
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }



import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getResumeHistory } from "@/lib/resume.functions";
import { ATSBadge } from "@/components/ATSBadge";
import { MarkdownResume } from "@/components/MarkdownResume";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FileText, Plus, Eye, Download } from "lucide-react";
import { downloadResumePdf } from "@/lib/export";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — ResuMatch" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["history"],
    queryFn: () => getResumeHistory(),
  });

  const [open, setOpen] = useState<null | { title: string; markdown: string }>(null);
  const items = data?.items ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Your resume history</h1>
          <p className="text-sm text-muted-foreground">Every generation, saved and ready to revisit.</p>
        </div>
        <Link to="/app">
          <Button className="gap-2">
            <Plus className="size-4" /> New generation
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          Loading…
        </div>
      ) : error ? (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-8 text-center text-destructive">
          Failed to load history. Please try refreshing the page.
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-primary/40 bg-primary-soft/30 p-12 text-center">
          <FileText className="mx-auto size-10 text-primary" />
          <div className="mt-3 font-display text-xl font-semibold">No resumes yet</div>
          <p className="mt-1 text-sm text-muted-foreground">
            Generate your first optimized resume to see it here.
          </p>
          <Link to="/app">
            <Button className="mt-5">Start optimizing</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-primary-soft/40 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Job title</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">ATS score</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} className="border-t border-border">
                  <td className="px-5 py-3 font-medium">{it.job_title ?? "Untitled"}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {new Date(it.created_at).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3">
                    <ATSBadge score={it.ats_score} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1"
                        onClick={() =>
                          setOpen({ title: it.job_title ?? "Resume", markdown: it.optimized_resume })
                        }
                      >
                        <Eye className="size-3.5" /> View
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="gap-1"
                        onClick={() =>
                          downloadResumePdf(
                            it.optimized_resume,
                            `${(it.job_title ?? "resume").replace(/\s+/g, "_")}.pdf`
                          )
                        }
                      >
                        <Download className="size-3.5" /> PDF
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[85vh] max-w-3xl overflow-auto">
          <DialogHeader>
            <DialogTitle>{open?.title}</DialogTitle>
          </DialogHeader>
          {open && (
            <div className="rounded-lg border border-border bg-background p-6">
              <MarkdownResume markdown={open.markdown} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}