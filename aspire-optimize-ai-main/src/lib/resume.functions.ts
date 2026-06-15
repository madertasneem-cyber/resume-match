// import { createServerFn } from "@tanstack/react-start";
// import { z } from "zod";
// import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// const SYSTEM_PROMPT = `You are an expert resume writer and ATS optimization specialist. Given the candidate's existing resume and a target job description, rewrite the resume to: (1) incorporate all relevant keywords from the job description naturally, (2) rewrite experience bullet points using strong action verbs and quantifiable achievements, (3) reorder and highlight the most relevant skills and experiences for this specific role, (4) keep the tone professional and authentic to the candidate. Output the complete rewritten resume in clean markdown format.

// After the resume, on a new line, output exactly:
// ---ATS_SCORE---
// Then a single integer between 0 and 100 representing how well the rewritten resume matches the job description, then on a new line:
// ---JOB_TITLE---
// Then the inferred job title from the job description (max 80 chars).`;

// const GenerateInput = z.object({
//   resumeText: z.string().min(20).max(40000),
//   jobDescription: z.string().min(20).max(20000),
// });

// const FREE_LIMIT = 3;

// export const generateResume = createServerFn({ method: "POST" })
//   .middleware([requireSupabaseAuth])
//   .inputValidator((input: unknown) => GenerateInput.parse(input))
//   .handler(async ({ data, context }) => {
//     const { supabase, userId } = context;

//     // Get Gemini API key from environment
//     const apiKey = process.env.GEMINI_API_KEY;
//     if (!apiKey) throw new Error("Gemini API key is not configured.");

//     // Check quota
//     const { data: profile } = await supabase
//       .from("profiles")
//       .select("plan, generations_used, generations_reset_at")
//       .eq("id", userId)
//       .maybeSingle();

//     if (profile) {
//       const reset = profile.generations_reset_at
//         ? new Date(profile.generations_reset_at)
//         : null;
//       let used = profile.generations_used ?? 0;
//       if (reset && reset.getTime() < Date.now()) {
//         used = 0;
//         const next = new Date();
//         next.setMonth(next.getMonth() + 1);
//         await supabase
//           .from("profiles")
//           .update({
//             generations_used: 0,
//             generations_reset_at: next.toISOString(),
//           })
//           .eq("id", userId);
//       }
//       if (profile.plan === "free" && used >= FREE_LIMIT) {
//         return {
//           error: "limit",
//           message: `Free plan limited to ${FREE_LIMIT} generations per month. Upgrade for unlimited.`,
//         } as const;
//       }
//     }

//     // Call Gemini API directly
//     const { GoogleGenerativeAI } = await import("@google/generative-ai");
//     const genAI = new GoogleGenerativeAI(apiKey);
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     let rawText: string;
//     try {
//       const response = await model.generateContent(
//         `${SYSTEM_PROMPT}\n\n# Candidate's Current Resume\n\n${data.resumeText}\n\n# Target Job Description\n\n${data.jobDescription}`
//       );
//       rawText = response.response.text();
//     } catch (e: unknown) {
//       const msg = e instanceof Error ? e.message : String(e);
//       if (msg.includes("429"))
//         return {
//           error: "rate_limit",
//           message: "Rate limit hit. Please try again shortly.",
//         } as const;
//       console.error("Gemini generation failed", e);
//       return {
//         error: "failed",
//         message: "Failed to generate resume.",
//       } as const;
//     }

//     // Parse ATS score and job title
//     const atsMatch = rawText.match(/---ATS_SCORE---\s*\n?(\d+)/);
//     const titleMatch = rawText.match(/---JOB_TITLE---\s*\n?(.+)/);
//     const atsScore = atsMatch
//       ? Math.max(0, Math.min(100, parseInt(atsMatch[1], 10)))
//       : null;
//     const jobTitle = titleMatch
//       ? titleMatch[1].trim().slice(0, 80)
//       : null;
//     const optimized = rawText.split("---ATS_SCORE---")[0].trim();

//     // Save to database
//     const { data: inserted, error: insErr } = await supabase
//       .from("resume_history")
//       .insert({
//         user_id: userId,
//         job_title: jobTitle,
//         ats_score: atsScore,
//         original_resume: data.resumeText.slice(0, 20000),
//         job_description: data.jobDescription.slice(0, 10000),
//         optimized_resume: optimized,
//       })
//       .select()
//       .single();

//     if (insErr) console.error("history insert failed", insErr);

//     // Increment usage count
//     if (profile) {
//       await supabase
//         .from("profiles")
//         .update({
//           generations_used: (profile.generations_used ?? 0) + 1,
//         })
//         .eq("id", userId);
//     }

//     return {
//       ok: true as const,
//       id: inserted?.id ?? null,
//       optimizedResume: optimized,
//       atsScore,
//       jobTitle,
//     };
//   });

// export const getResumeHistory = createServerFn({ method: "GET" })
//   .middleware([requireSupabaseAuth])
//   .handler(async ({ context }) => {
//     const { supabase, userId } = context;
//     const { data, error } = await supabase
//       .from("resume_history")
//       .select("id, job_title, ats_score, created_at, optimized_resume")
//       .eq("user_id", userId)
//       .order("created_at", { ascending: false })
//       .limit(50);
//     if (error) throw new Error(error.message);
//     return { items: data ?? [] };
//   });

// export const getProfile = createServerFn({ method: "GET" })
//   .middleware([requireSupabaseAuth])
//   .handler(async ({ context }) => {
//     const { supabase, userId } = context;
//     const { data } = await supabase
//       .from("profiles")
//       .select("email, full_name, plan, generations_used, generations_reset_at")
//       .eq("id", userId)
//       .maybeSingle();
//     return { profile: data };
//   });

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

// function getAuthHeaders(): HeadersInit {
//   const token = localStorage.getItem("token");
//   return {
//     Authorization: `Bearer ${token}`,
//   };
// }

// export interface ResumeHistoryItem {
//   id: number;
//   job_title: string | null;
//   ats_score: number | null;
//   created_at: string;
//   optimized_resume: string;
// }

// export async function getResumeHistory(): Promise<{ items: ResumeHistoryItem[] }> {
// const res = await fetch(`${API_URL}/api/resume/history`, {    headers: getAuthHeaders(),
//   });

//   if (!res.ok) {
//     const err = await res.json().catch(() => ({}));
//     throw new Error(err.error || "Failed to fetch resume history");
//   }

//   const data = await res.json();
//   return { items: data.items ?? [] };
// }

// export async function generateResumeApi(formData: FormData): Promise<{
//   success: boolean;
//   resume: string;
//   atsScore: number | null;
//   jobTitle: string | null;
//   error?: string;
// }> {
//   const res = await fetch(`${API_URL}/api/resumes/generate`, {
//     method: "POST",
//     headers: getAuthHeaders(),
//     body: formData,
//   });

//   const data = await res.json();
//   return data;
// }

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
  };
}

export interface ResumeHistoryItem {
  id: number;
  job_title: string | null;
  ats_score: number | null;
  created_at: string;
  optimized_resume: string;
}

export async function getResumeHistory(): Promise<{ items: ResumeHistoryItem[] }> {
  const res = await fetch(`${API_URL}/api/resume/history`, {
    headers: getAuthHeaders(),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to fetch resume history");
  }

  const data = await res.json();
  return { items: data.items ?? [] };
}

export async function generateResumeApi(formData: FormData): Promise<{
  success: boolean;
  resume: string;
  atsScore: number | null;
  jobTitle: string | null;
  error?: string;
}> {
  const res = await fetch(`${API_URL}/api/resume/generate`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: formData,
  });

  const data = await res.json();
  return data;
}