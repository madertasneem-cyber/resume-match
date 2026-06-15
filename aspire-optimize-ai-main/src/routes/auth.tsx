// import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { supabase } from "@/integrations/supabase/client";
// import { lovable } from "@/integrations/lovable/index";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Sparkles } from "lucide-react";
// import { toast } from "sonner";

// export const Route = createFileRoute("/auth")({
//   head: () => ({ meta: [{ title: "Sign in — ResuMatch" }] }),
//   component: AuthPage,
// });

// function AuthPage() {
//   const navigate = useNavigate();
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     supabase.auth.getUser().then(({ data }) => {
//       if (data.user) navigate({ to: "/app", replace: true });
//     });
//   }, [navigate]);

//   const signIn = async () => {
//     setLoading(true);
//     const { error } = await supabase.auth.signInWithPassword({ email, password });
//     setLoading(false);
//     if (error) return toast.error(error.message);
//     toast.success("Welcome back!");
//     router.navigate({ to: "/app" });
//   };

//   const signUp = async () => {
//     setLoading(true);
//     const { error } = await supabase.auth.signUp({
//       email,
//       password,
//       options: { emailRedirectTo: window.location.origin + "/app" },
//     });
//     setLoading(false);
//     if (error) return toast.error(error.message);
//     toast.success("Account created!");
//     router.navigate({ to: "/app" });
//   };

//   const google = async () => {
//     const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/app" });
//     if (result.error) toast.error("Google sign-in failed");
//   };

//   return (
//     <div className="bg-hero-gradient">
//       <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-6 py-16">
//         <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
//           <div className="flex flex-col items-center text-center">
//             <div className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
//               <Sparkles className="size-5" />
//             </div>
//             <h1 className="mt-3 font-display text-2xl font-bold">Welcome to ResuMatch</h1>
//             <p className="mt-1 text-sm text-muted-foreground">Sign in to optimize and save your resumes.</p>
//           </div>

//           <Button variant="outline" onClick={google} className="mt-6 w-full">
//             Continue with Google
//           </Button>

//           <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
//             <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
//           </div>

//           <Tabs defaultValue="signin">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="signin">Sign in</TabsTrigger>
//               <TabsTrigger value="signup">Sign up</TabsTrigger>
//             </TabsList>
//             <TabsContent value="signin" className="mt-4 space-y-3">
//               <div>
//                 <Label htmlFor="email-in">Email</Label>
//                 <Input id="email-in" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
//               </div>
//               <div>
//                 <Label htmlFor="pw-in">Password</Label>
//                 <Input id="pw-in" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
//               </div>
//               <Button onClick={signIn} disabled={loading} className="w-full">Sign in</Button>
//             </TabsContent>
//             <TabsContent value="signup" className="mt-4 space-y-3">
//               <div>
//                 <Label htmlFor="email-up">Email</Label>
//                 <Input id="email-up" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
//               </div>
//               <div>
//                 <Label htmlFor="pw-up">Password (min 8 chars)</Label>
//                 <Input id="pw-up" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
//               </div>
//               <Button onClick={signUp} disabled={loading} className="w-full">Create account</Button>
//             </TabsContent>
//           </Tabs>

//           <p className="mt-6 text-center text-xs text-muted-foreground">
//             By continuing you agree to our terms. <Link to="/" className="underline">Back home</Link>.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { authService } from "@/lib/auth";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Sparkles } from "lucide-react";
// import { toast } from "sonner";

// export const Route = createFileRoute("/auth")({
//   head: () => ({ meta: [{ title: "Sign in — ResuMatch" }] }),
//   component: AuthPage,
// });

// function AuthPage() {
//   const navigate = useNavigate();
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     // If already logged in, redirect to app
//     if (authService.isLoggedIn()) {
//       navigate({ to: "/app", replace: true });
//     }
//   }, [navigate]);

//   const signIn = async () => {
//     if (!email || !password) return toast.error("Please fill in all fields");
//     setLoading(true);
//     try {
//       const data = await authService.login(email, password);
//       if (!data.success) {
//         toast.error(data.message || "Invalid email or password");
//         return;
//       }
//       toast.success("Welcome back!");
//       router.navigate({ to: "/app" });
//     } catch (err) {
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const signUp = async () => {
//     if (!email || !password) return toast.error("Please fill in all fields");
//     if (password.length < 8) return toast.error("Password must be at least 8 characters");
//     setLoading(true);
//     try {
//       const data = await authService.register(email, password, fullName);
//       if (!data.success) {
//         toast.error(data.message || "Registration failed");
//         return;
//       }
//       toast.success("Account created! Welcome to ResuMatch 🎉");
//       router.navigate({ to: "/app" });
//     } catch (err) {
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-hero-gradient">
//       <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-6 py-16">
//         <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
//           <div className="flex flex-col items-center text-center">
//             <div className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
//               <Sparkles className="size-5" />
//             </div>
//             <h1 className="mt-3 font-display text-2xl font-bold">Welcome to ResuMatch</h1>
//             <p className="mt-1 text-sm text-muted-foreground">Sign in to optimize and save your resumes.</p>
//           </div>

//           {/* ✅ Google sign-in removed — not supported with custom JWT auth */}

//           <Tabs defaultValue="signin" className="mt-6">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="signin">Sign in</TabsTrigger>
//               <TabsTrigger value="signup">Sign up</TabsTrigger>
//             </TabsList>

//             <TabsContent value="signin" className="mt-4 space-y-3">
//               <div>
//                 <Label htmlFor="email-in">Email</Label>
//                 <Input
//                   id="email-in"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && signIn()}
//                 />
//               </div>
//               <div>
//                 <Label htmlFor="pw-in">Password</Label>
//                 <Input
//                   id="pw-in"
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && signIn()}
//                 />
//               </div>
//               <Button onClick={signIn} disabled={loading} className="w-full">
//                 {loading ? "Signing in..." : "Sign in"}
//               </Button>
//             </TabsContent>

//             <TabsContent value="signup" className="mt-4 space-y-3">
//               <div>
//                 <Label htmlFor="name-up">Full Name</Label>
//                 <Input
//                   id="name-up"
//                   type="text"
//                   placeholder="John Doe"
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                 />
//               </div>
//               <div>
//                 <Label htmlFor="email-up">Email</Label>
//                 <Input
//                   id="email-up"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>
//               <div>
//                 <Label htmlFor="pw-up">Password (min 8 chars)</Label>
//                 <Input
//                   id="pw-up"
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && signUp()}
//                 />
//               </div>
//               <Button onClick={signUp} disabled={loading} className="w-full">
//                 {loading ? "Creating account..." : "Create account"}
//               </Button>
//             </TabsContent>
//           </Tabs>

//           <p className="mt-6 text-center text-xs text-muted-foreground">
//             By continuing you agree to our terms.{" "}
//             <Link to="/" className="underline">Back home</Link>.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }    











import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { authService } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sparkles, Mail, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — ResuMatch" }] }),
  component: AuthPage,
});

type SignupStep = "credentials" | "otp";

function AuthPage() {
  const navigate = useNavigate();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  // Dynamic OTP registration states
  const [signupStep, setSignupStep] = useState<SignupStep>("credentials");
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  // Handle countdown for resending verification code
  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => setResendTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [resendTimer]);

  useEffect(() => {
    // If already logged in, redirect to app
    if (authService.isLoggedIn()) {
      navigate({ to: "/app", replace: true });
    }
  }, [navigate]);

  const signIn = async () => {
    if (!email || !password) return toast.error("Please fill in all fields");
    setLoading(true);
    try {
      const data = await authService.login(email, password);
      if (!data.success) {
        toast.error(data.message || "Invalid email or password");
        return;
      }
      toast.success("Welcome back!");
      router.navigate({ to: "/app" });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 1: Initialize account creation and request OTP code
  const signUpIntent = async () => {
    if (!email || !password || !fullName) return toast.error("Please fill in all fields");
    if (password.length < 8) return toast.error("Password must be at least 8 characters");
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3001/api/auth/register-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name: fullName }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || "Registration initialization failed");
      }
      
      toast.success("Verification token dispatched to your email!");
      setSignupStep("otp");
      setResendTimer(60);
    } catch (err: any) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Validate the OTP token sent to the user's email inbox
  const verifyOtp = async () => {
    if (!otp || otp.length !== 6) return toast.error("Please enter a valid 6-digit code");
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3001/api/auth/register-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid or expired token");
      }

      toast.success("Account verified! Welcome to ResuMatch 🎉");
      localStorage.setItem("auth_token", data.token);
      router.navigate({ to: "/app" });
    } catch (err: any) {
      toast.error(err.message || "Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-hero-gradient">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-6 py-16">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
          <div className="flex flex-col items-center text-center">
            <div className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-5" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold">Welcome to ResuMatch</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to optimize and save your resumes.</p>
          </div>

          <Tabs defaultValue="signin" className="mt-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Sign up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-4 space-y-3">
              <div>
                <Label htmlFor="email-in">Email</Label>
                <Input
                  id="email-in"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && signIn()}
                />
              </div>
              <div>
                <Label htmlFor="pw-in">Password</Label>
                <Input
                  id="pw-in"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && signIn()}
                />
              </div>
              <Button onClick={signIn} disabled={loading} className="w-full">
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </TabsContent>

            <TabsContent value="signup" className="mt-4 space-y-3">
              {signupStep === "credentials" ? (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name-up">Full Name</Label>
                    <Input
                      id="name-up"
                      type="text"
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email-up">Email</Label>
                    <Input
                      id="email-up"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="pw-up">Password (min 8 chars)</Label>
                    <Input
                      id="pw-up"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && signUpIntent()}
                    />
                  </div>
                  <Button onClick={signUpIntent} disabled={loading} className="w-full gap-2">
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <>
                        Get Code <ArrowRight className="size-4" />
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 pt-2">
                  <div className="text-center space-y-1">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">
                      <Mail className="size-5" />
                    </div>
                    <h2 className="text-lg font-semibold tracking-tight">Enter verification code</h2>
                    <p className="text-xs text-muted-foreground">
                      Sent to <span className="font-medium text-foreground">{email}</span>
                    </p>
                  </div>
                  
                  <Input 
                    type="text" 
                    maxLength={6} 
                    placeholder="000000" 
                    className="text-center text-2xl tracking-widest font-mono h-12" 
                    value={otp} 
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} 
                    onKeyDown={(e) => e.key === "Enter" && verifyOtp()}
                    autoFocus
                  />
                  
                  <Button onClick={verifyOtp} disabled={loading} className="w-full gap-2">
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <>
                        Verify Account <ShieldCheck className="size-4" />
                      </>
                    )}
                  </Button>

                  <div className="text-center text-xs pt-1">
                    {resendTimer > 0 ? (
                      <p className="text-muted-foreground">Resend available in {resendTimer}s</p>
                    ) : (
                      <button 
                        type="button" 
                        onClick={signUpIntent} 
                        className="text-primary hover:underline font-medium"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing you agree to our terms.{" "}
            <Link to="/" className="underline">Back home</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}