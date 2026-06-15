// import { createFileRoute, Link } from "@tanstack/react-router";
// import { Button } from "@/components/ui/button";
// import { SiteFooter } from "@/components/SiteFooter";
// import {
//   ArrowRight,
//   Upload,
//   Wand2,
//   Download,
//   Sparkles,
//   ShieldCheck,
//   Target,
//   Layers,
//   Clock,
//   History,
//   Check,
// } from "lucide-react";

// export const Route = createFileRoute("/")({
//   head: () => ({
//     meta: [
//       { title: "ResuMatch — AI Resume Optimizer for Any Job" },
//       { name: "description", content: "Upload your resume, paste a job description, and get an ATS-optimized resume rewritten by AI in seconds." },
//       { property: "og:title", content: "ResuMatch — AI Resume Optimizer" },
//       { property: "og:description", content: "ATS-optimized resumes, tailored to every role." },
//     ],
//   }),
//   component: Landing,
// });

// const steps = [
//   { icon: Upload, title: "Upload your resume", body: "Drop in your PDF or DOCX. We'll parse the content and preserve your authentic story." },
//   { icon: Wand2, title: "Add the job description", body: "Paste the listing or upload a file. ResuMatch extracts the keywords that matter most." },
//   { icon: Download, title: "Download and apply", body: "Get a polished, ATS-ready resume with a match score — export to PDF or DOCX instantly." },
// ];

// const features = [
//   { icon: Target, title: "ATS-optimized rewrites", body: "Keywords, formatting, and ranking signals tuned to pass automated screeners." },
//   { icon: Sparkles, title: "Strong action verbs", body: "Bullets rewritten with measurable outcomes and confident language." },
//   { icon: ShieldCheck, title: "Authentically you", body: "Your experience stays truthful — we never invent jobs or credentials." },
//   { icon: Layers, title: "Multiple templates", body: "Clean, recruiter-tested layouts. Upgrade to Pro for the full library." },
//   { icon: Clock, title: "Generated in seconds", body: "Stop spending hours rewriting. ResuMatch tailors in under a minute." },
//   { icon: History, title: "Version history", body: "Every generation saved. Compare past attempts and reuse what worked." },
// ];

// const tiers = [
//   { name: "Free", price: "$0", cadence: "forever", features: ["3 generations / month", "PDF export", "2 templates"], cta: "Start free" },
//   { name: "Pro", price: "$5", cadence: "/ month", features: ["Unlimited generations", "PDF + DOCX export", "12 templates", "Version history"], cta: "Go Pro", featured: true },
//   { name: "Team", price: "$10", cadence: "/ month", features: ["5 seats included", "Bulk processing", "Shared team dashboard"], cta: "Start team trial" },
// ];

// const testimonials = [
//   { quote: "Landed 4 interviews in two weeks. The bullet rewrites alone were worth it.", name: "Priya S.", role: "Product Manager" },
//   { quote: "I stopped tweaking my resume manually. ResuMatch handles it every time.", name: "Marcus T.", role: "Software Engineer" },
//   { quote: "The ATS score gave me real confidence before hitting apply.", name: "Elena R.", role: "Marketing Lead" },
// ];

// function Landing() {
//   return (
//     <>
//       <section className="bg-hero-gradient">
//         <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 text-center md:pt-28 md:pb-32">
//           <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/60 px-3 py-1 text-xs font-medium text-primary">
//             <Sparkles className="size-3.5" /> AI-powered ATS optimization
//           </span>
//           <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
//             The resume that lands the <span className="text-primary">interview</span>.
//           </h1>
//           <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
//             Upload your resume, paste any job description, and ResuMatch rewrites it to match — keywords, action verbs, ATS-ready format.
//           </p>
//           <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//             <Link to="/app">
//               <Button size="lg" className="gap-2">
//                 Optimize my resume <ArrowRight className="size-4" />
//               </Button>
//             </Link>
//             <Link to="/pricing">
//               <Button size="lg" variant="outline">
//                 See pricing
//               </Button>
//             </Link>
//           </div>
//           <div className="mt-12 grid gap-3 text-xs text-muted-foreground sm:grid-cols-3 sm:gap-6">
//             <div>✓ No credit card required</div>
//             <div>✓ 3 free generations every month</div>
//             <div>✓ Export as PDF or DOCX</div>
//           </div>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-6 py-24">
//         <h2 className="text-center text-4xl font-bold">How it works</h2>
//         <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">From upload to interview-ready in three steps.</p>
//         <div className="mt-14 grid gap-8 md:grid-cols-3">
//           {steps.map((s, i) => (
//             <div key={i} className="relative rounded-2xl border border-border bg-card p-8 shadow-sm">
//               <div className="absolute -top-4 left-8 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground font-display text-lg font-bold">
//                 {i + 1}
//               </div>
//               <s.icon className="mt-2 size-6 text-primary" />
//               <div className="mt-4 font-display text-xl font-semibold">{s.title}</div>
//               <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="bg-primary-soft/40 py-24">
//         <div className="mx-auto max-w-7xl px-6">
//           <h2 className="text-center text-4xl font-bold">Built for the modern job hunt</h2>
//           <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {features.map((f, i) => (
//               <div key={i} className="rounded-xl border border-border bg-card p-6">
//                 <f.icon className="size-6 text-primary" />
//                 <div className="mt-4 font-semibold">{f.title}</div>
//                 <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-6 py-24" id="pricing">
//         <h2 className="text-center text-4xl font-bold">Simple pricing</h2>
//         <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Start free. Upgrade when you're ready to apply at scale.</p>
//         <div className="mt-14 grid gap-6 md:grid-cols-3">
//           {tiers.map((t) => (
//             <div
//               key={t.name}
//               className={`rounded-2xl border p-8 ${t.featured ? "border-primary bg-primary text-primary-foreground shadow-xl" : "border-border bg-card"}`}
//             >
//               <div className="font-display text-2xl font-semibold">{t.name}</div>
//               <div className="mt-4 flex items-baseline gap-1">
//                 <span className="font-display text-5xl font-bold">{t.price}</span>
//                 <span className={t.featured ? "text-primary-foreground/80" : "text-muted-foreground"}>{t.cadence}</span>
//               </div>
//               <ul className="mt-6 space-y-3 text-sm">
//                 {t.features.map((f) => (
//                   <li key={f} className="flex items-start gap-2">
//                     <Check className={`mt-0.5 size-4 shrink-0 ${t.featured ? "text-primary-foreground" : "text-primary"}`} />
//                     <span>{f}</span>
//                   </li>
//                 ))}
//               </ul>
//               <Link to="/app">
//                 <Button variant={t.featured ? "secondary" : "default"} className="mt-8 w-full">
//                   {t.cta}
//                 </Button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="bg-primary-soft/40 py-24">
//         <div className="mx-auto max-w-7xl px-6">
//           <h2 className="text-center text-4xl font-bold">Loved by job seekers</h2>
//           <div className="mt-14 grid gap-6 md:grid-cols-3">
//             {testimonials.map((t, i) => (
//               <figure key={i} className="rounded-xl border border-border bg-card p-6">
//                 <blockquote className="font-display text-lg leading-snug">"{t.quote}"</blockquote>
//                 <figcaption className="mt-4 text-sm">
//                   <div className="font-semibold">{t.name}</div>
//                   <div className="text-muted-foreground">{t.role}</div>
//                 </figcaption>
//               </figure>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="mx-auto max-w-4xl px-6 py-24 text-center">
//         <h2 className="text-4xl font-bold">Your next role is one upload away.</h2>
//         <p className="mt-4 text-muted-foreground">Join thousands using ResuMatch to land interviews faster.</p>
//         <Link to="/app">
//           <Button size="lg" className="mt-8 gap-2">
//             Generate my resume <ArrowRight className="size-4" />
//           </Button>
//         </Link>
//       </section>

//       <SiteFooter />
//     </>
//   );
// }

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/SiteFooter";
import {
  ArrowRight,
  Upload,
  Wand2,
  Download,
  Sparkles,
  ShieldCheck,
  Target,
  Layers,
  Clock,
  History,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ResuMatch — AI Resume Optimizer for Any Job" },
      { name: "description", content: "Upload your resume, paste a job description, and get an ATS-optimized resume rewritten by AI in seconds." },
      { property: "og:title", content: "ResuMatch — AI Resume Optimizer" },
      { property: "og:description", content: "ATS-optimized resumes, tailored to every role." },
    ],
  }),
  component: Landing,
});

const steps = [
  { icon: Upload, title: "Upload your resume", body: "Drop in your PDF or DOCX. We'll parse the content and preserve your authentic story." },
  { icon: Wand2, title: "Add the job description", body: "Paste the listing or upload a file. ResuMatch extracts the keywords that matter most." },
  { icon: Download, title: "Download and apply", body: "Get a polished, ATS-ready resume with a match score — export to PDF or DOCX instantly." },
];

const features = [
  { icon: Target, title: "ATS-optimized rewrites", body: "Keywords, formatting, and ranking signals tuned to pass automated screeners." },
  { icon: Sparkles, title: "Strong action verbs", body: "Bullets rewritten with measurable outcomes and confident language." },
  { icon: ShieldCheck, title: "Authentically you", body: "Your experience stays truthful — we never invent jobs or credentials." },
  { icon: Layers, title: "Multiple templates", body: "Clean, recruiter-tested layouts. Upgrade to Pro for the full library." },
  { icon: Clock, title: "Generated in seconds", body: "Stop spending hours rewriting. ResuMatch tailors in under a minute." },
  { icon: History, title: "Version history", body: "Every generation saved. Compare past attempts and reuse what worked." },
];

const tiers = [
  { name: "Free", price: "$0", cadence: "forever", features: ["3 generations / month", "PDF export", "2 templates"], cta: "Start free", plan: "free" },
  { name: "Pro", price: "$5", cadence: "/ month", features: ["Unlimited generations", "PDF + DOCX export", "12 templates", "Version history"], cta: "Go Pro", plan: "pro", featured: true },
  { name: "Team", price: "$10", cadence: "/ month", features: ["5 seats included", "Bulk processing", "Shared team dashboard"], cta: "Start team trial", plan: "team" },
];

const testimonials = [
  { quote: "Landed 4 interviews in two weeks. The bullet rewrites alone were worth it.", name: "Priya S.", role: "Product Manager" },
  { quote: "I stopped tweaking my resume manually. ResuMatch handles it every time.", name: "Marcus T.", role: "Software Engineer" },
  { quote: "The ATS score gave me real confidence before hitting apply.", name: "Elena R.", role: "Marketing Lead" },
];

function Landing() {
  const navigate = useNavigate();

  const handlePayment = async (plan: string) => {
    if (plan === "free") {
      navigate({ to: "/app" });
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const { order } = await res.json();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "ResuMatch",
        description: `${plan} Plan`,
        order_id: order.id,

        handler: async (response: any) => {
          const verify = await fetch("http://localhost:3001/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });

          const result = await verify.json();
          if (result.success) {
            alert(`Payment successful! 🎉 Welcome to ${plan}`);
            navigate({ to: "/app" });
          }
        },

        prefill: { name: "", email: "" },
        theme: { color: "#6366f1" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <section className="bg-hero-gradient">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 text-center md:pt-28 md:pb-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/60 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" /> AI-powered ATS optimization
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
            The resume that lands the <span className="text-primary">interview</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            Upload your resume, paste any job description, and ResuMatch rewrites it to match — keywords, action verbs, ATS-ready format.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/app">
              <Button size="lg" className="gap-2">
                Optimize my resume <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline">
                See pricing
              </Button>
            </Link>
          </div>
          <div className="mt-12 grid gap-3 text-xs text-muted-foreground sm:grid-cols-3 sm:gap-6">
            <div>✓ No credit card required</div>
            <div>✓ 3 free generations every month</div>
            <div>✓ Export as PDF or DOCX</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-center text-4xl font-bold">How it works</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">From upload to interview-ready in three steps.</p>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={i} className="relative rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="absolute -top-4 left-8 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground font-display text-lg font-bold">
                {i + 1}
              </div>
              <s.icon className="mt-2 size-6 text-primary" />
              <div className="mt-4 font-display text-xl font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-soft/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-4xl font-bold">Built for the modern job hunt</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <f.icon className="size-6 text-primary" />
                <div className="mt-4 font-semibold">{f.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Pricing section — buttons now trigger Razorpay */}
      <section className="mx-auto max-w-7xl px-6 py-24" id="pricing">
        <h2 className="text-center text-4xl font-bold">Simple pricing</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Start free. Upgrade when you're ready to apply at scale.</p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`rounded-2xl border p-8 ${t.featured ? "border-primary bg-primary text-primary-foreground shadow-xl" : "border-border bg-card"}`}
            >
              <div className="font-display text-2xl font-semibold">{t.name}</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold">{t.price}</span>
                <span className={t.featured ? "text-primary-foreground/80" : "text-muted-foreground"}>{t.cadence}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`mt-0.5 size-4 shrink-0 ${t.featured ? "text-primary-foreground" : "text-primary"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {/* ✅ Removed <Link to="/app">, now uses handlePayment */}
              <Button
                variant={t.featured ? "secondary" : "default"}
                className="mt-8 w-full"
                onClick={() => handlePayment(t.plan)}
              >
                {t.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-soft/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-4xl font-bold">Loved by job seekers</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="rounded-xl border border-border bg-card p-6">
                <blockquote className="font-display text-lg leading-snug">"{t.quote}"</blockquote>
                <figcaption className="mt-4 text-sm">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-4xl font-bold">Your next role is one upload away.</h2>
        <p className="mt-4 text-muted-foreground">Join thousands using ResuMatch to land interviews faster.</p>
        <Link to="/app">
          <Button size="lg" className="mt-8 gap-2">
            Generate my resume <ArrowRight className="size-4" />
          </Button>
        </Link>
      </section>

      <SiteFooter />
    </>
  );
}