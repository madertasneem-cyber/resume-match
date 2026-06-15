// import { Link, useRouter } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { Sparkles, LogOut } from "lucide-react";
// import { supabase } from "@/integrations/supabase/client";
// import { Button } from "@/components/ui/button";

// export function SiteNav() {
//   const router = useRouter();
//   const [email, setEmail] = useState<string | null>(null);

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user?.email ?? null));
//     const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
//       setEmail(session?.user?.email ?? null);
//     });
//     return () => sub.subscription.unsubscribe();
//   }, []);

//   const signOut = async () => {
//     await supabase.auth.signOut();
//     router.navigate({ to: "/" });
//   };

//   return (
//     <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
//       <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
//         <Link to="/" className="flex items-center gap-2">
//           <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
//             <Sparkles className="size-4" />
//           </div>
//           <span className="font-display text-xl font-bold tracking-tight">ResuMatch</span>
//         </Link>
//         <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
//           <Link to="/" className="hover:text-foreground" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground" }}>
//             Home
//           </Link>
//           <Link to="/pricing" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
//             Pricing
//           </Link>
//           {email && (
//             <>
//               <Link to="/app" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
//                 Optimizer
//               </Link>
//               <Link to="/dashboard" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
//                 Dashboard
//               </Link>
//             </>
//           )}
//         </nav>
//         <div className="flex items-center gap-2">
//           {email ? (
//             <>
//               <span className="hidden text-xs text-muted-foreground sm:inline">{email}</span>
//               <Button variant="ghost" size="sm" onClick={signOut}>
//                 <LogOut className="size-4" />
//               </Button>
//             </>
//           ) : (
//             <>
//               <Link to="/auth">
//                 <Button variant="ghost" size="sm">
//                   Sign in
//                 </Button>
//               </Link>
//               <Link to="/app">
//                 <Button size="sm">Try free</Button>
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }


// import { Link, useRouter } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { Sparkles, LogOut } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { authService } from "@/lib/auth";

// export function SiteNav() {
//   const router = useRouter();
//   const [email, setEmail] = useState<string | null>(null);

//   useEffect(() => {
//     // Check if user is logged in via JWT
//     const token = authService.getToken();
//     if (token) {
//       // Fetch current user from backend
//       fetch("http://localhost:3001/api/auth/me", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//         .then((res) => res.json())
//         .then((data) => {
//           if (data.success) setEmail(data.user.email);
//           else {
//             authService.logout();
//             setEmail(null);
//           }
//         })
//         .catch(() => setEmail(null));
//     }
//   }, []);

//   const signOut = () => {
//     authService.logout();
//     setEmail(null);
//     router.navigate({ to: "/" });
//   };

//   return (
//     <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
//       <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
//         <Link to="/" className="flex items-center gap-2">
//           <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
//             <Sparkles className="size-4" />
//           </div>
//           <span className="font-display text-xl font-bold tracking-tight">ResuMatch</span>
//         </Link>
//         <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
//           <Link to="/" className="hover:text-foreground" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground" }}>
//             Home
//           </Link>
//           <Link to="/pricing" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
//             Pricing
//           </Link>
//           {email && (
//             <>
//               <Link to="/app" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
//                 Optimizer
//               </Link>
//               <Link to="/dashboard" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
//                 Dashboard
//               </Link>
//             </>
//           )}
//         </nav>
//         <div className="flex items-center gap-2">
//           {email ? (
//             <>
//               <span className="hidden text-xs text-muted-foreground sm:inline">{email}</span>
//               <Button variant="ghost" size="sm" onClick={signOut}>
//                 <LogOut className="size-4" />
//               </Button>
//             </>
//           ) : (
//             <>
//               <Link to="/auth">
//                 <Button variant="ghost" size="sm">Sign in</Button>
//               </Link>
//               <Link to="/app">
//                 <Button size="sm">Try free</Button>
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authService } from "@/lib/auth";

export function SiteNav() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    // ✅ Get user from localStorage immediately (no network call)
    const user = authService.getUser();
    if (user) {
      setEmail(user.email);
    } else if (authService.getToken()) {
      // Fallback: fetch from backend if token exists but no cached user
      fetch("http://localhost:3001/api/auth/me", {
        headers: { Authorization: `Bearer ${authService.getToken()}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setEmail(data.user.email);
            localStorage.setItem("user", JSON.stringify(data.user));
          } else {
            authService.logout();
          }
        })
        .catch(() => setEmail(null));
    }
  }, []);

  const signOut = () => {
    authService.logout();
    setEmail(null);
    router.navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">ResuMatch</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <Link to="/" className="hover:text-foreground" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground" }}>
            Home
          </Link>
          <Link to="/pricing" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
            Pricing
          </Link>
          {email && (
            <>
              <Link to="/app" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
                Optimizer
              </Link>
              <Link to="/dashboard" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
                Dashboard
              </Link>
            </>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {email ? (
            <>
              <span className="hidden text-xs text-muted-foreground sm:inline">{email}</span>
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut className="size-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/auth">
                <Button variant="ghost" size="sm">Sign in</Button>
              </Link>
              <Link to="/app">
                <Button size="sm">Try free</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}