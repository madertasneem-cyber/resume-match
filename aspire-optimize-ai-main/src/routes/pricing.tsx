// import { createFileRoute, Link } from "@tanstack/react-router";
// import { Button } from "@/components/ui/button";
// import { SiteFooter } from "@/components/SiteFooter";
// import { Check } from "lucide-react";

// export const Route = createFileRoute("/pricing")({
//   head: () => ({
//     meta: [
//       { title: "Pricing — ResuMatch" },
//       { name: "description", content: "Pick the plan that fits your job search — Free, Pro, or Team." },
//       { property: "og:title", content: "ResuMatch Pricing" },
//       { property: "og:description", content: "Free, Pro, and Team plans for AI resume optimization." },
//     ],
//   }),
//   component: PricingPage,
// });

// const tiers = [
//   {
//     name: "Free",
//     price: "$0",
//     cadence: "forever",
//     blurb: "Try ResuMatch on your next application.",
//     features: ["3 generations / month", "PDF export", "2 templates", "ATS score"],
//     cta: "Start free",
//   },
//   {
//     name: "Pro",
//     price: "$5",
//     cadence: "/ month",
//     blurb: "Unlimited tailoring for active job seekers.",
//     features: ["Unlimited generations", "PDF + DOCX export", "12 templates", "Version history", "Priority AI"],
//     cta: "Upgrade to Pro",
//     featured: true,
//   },
//   {
//     name: "Team",
//     price: "$10",
//     cadence: "/ month",
//     blurb: "Bulk processing for recruiters & coaches.",
//     features: ["5 seats included", "Bulk processing", "Shared team dashboard", "Admin controls"],
//     cta: "Start team trial",
//   },
// ];

// function PricingPage() {
//   return (
//     <>
//       <section className="bg-hero-gradient">
//         <div className="mx-auto max-w-7xl px-6 py-20 text-center">
//           <h1 className="font-display text-5xl font-bold">Pricing built for your job search.</h1>
//           <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
//             Start free. Upgrade once you're applying to multiple roles each week.
//           </p>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-6 pb-24">
//         <div className="grid gap-6 md:grid-cols-3">
//           {tiers.map((t) => (
//             <div
//               key={t.name}
//               className={`rounded-2xl border p-8 ${t.featured ? "border-primary bg-primary text-primary-foreground shadow-xl" : "border-border bg-card"}`}
//             >
//               <div className="font-display text-2xl font-semibold">{t.name}</div>
//               <p className={`mt-1 text-sm ${t.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{t.blurb}</p>
//               <div className="mt-6 flex items-baseline gap-1">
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

//         <div className="mt-12 rounded-xl border border-dashed border-primary/40 bg-primary-soft/40 p-6 text-center text-sm text-muted-foreground">
//           Payments coming soon — for now, Pro and Team upgrades are simulated for early access users.
//         </div>
//       </section>

//       <SiteFooter />
//     </>
//   );
// }

import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/SiteFooter";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — ResuMatch" },
      { name: "description", content: "Pick the plan that fits your job search — Free, Pro, or Team." },
      { property: "og:title", content: "ResuMatch Pricing" },
      { property: "og:description", content: "Free, Pro, and Team plans for AI resume optimization." },
    ],
  }),
  component: PricingPage,
});

const tiers = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    blurb: "Try ResuMatch on your next application.",
    features: ["3 generations / month", "PDF export", "2 templates", "ATS score"],
    cta: "Start free",
    plan: "free",
  },
  {
    name: "Pro",
    price: "$5",
    cadence: "/ month",
    blurb: "Unlimited tailoring for active job seekers.",
    features: ["Unlimited generations", "PDF + DOCX export", "12 templates", "Version history", "Priority AI"],
    cta: "Upgrade to Pro",
    plan: "pro",
    featured: true,
  },
  {
    name: "Team",
    price: "$10",
    cadence: "/ month",
    blurb: "Bulk processing for recruiters & coaches.",
    features: ["5 seats included", "Bulk processing", "Shared team dashboard", "Admin controls"],
    cta: "Start team trial",
    plan: "team",
  },
];

function PricingPage() {

  const handlePayment = async (plan: string) => {
    // Free plan — just go to app
    if (plan === "free") {
      window.location.href = "/app";
      return;
    }

    try {
      // 1. Create order from backend
      const res = await fetch("http://localhost:3001/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const { order } = await res.json();

      // 2. Open Razorpay checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,  // Vite uses VITE_ prefix
        amount: order.amount,
        currency: "INR",
        name: "ResuMatch",
        description: `${plan} Plan`,
        order_id: order.id,

        handler: async (response: any) => {
          // 3. Verify payment
          const verify = await fetch("http://localhost:3001/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });

          const result = await verify.json();
          if (result.success) {
            alert("Payment successful! 🎉 Welcome to " + plan);
            window.location.href = "/app";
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
        <div className="mx-auto max-w-7xl px-6 py-20 text-center">
          <h1 className="font-display text-5xl font-bold">Pricing built for your job search.</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Start free. Upgrade once you're applying to multiple roles each week.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`rounded-2xl border p-8 ${t.featured ? "border-primary bg-primary text-primary-foreground shadow-xl" : "border-border bg-card"}`}
            >
              <div className="font-display text-2xl font-semibold">{t.name}</div>
              <p className={`mt-1 text-sm ${t.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{t.blurb}</p>
              <div className="mt-6 flex items-baseline gap-1">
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
              {/* ✅ Removed <Link>, now uses handlePayment */}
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

        <div className="mt-12 rounded-xl border border-dashed border-primary/40 bg-primary-soft/40 p-6 text-center text-sm text-muted-foreground">
          Payments coming soon — for now, Pro and Team upgrades are simulated for early access users.
        </div>
      </section>

      <SiteFooter />
    </>
  );
}