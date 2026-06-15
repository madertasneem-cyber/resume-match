// import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
// import { supabase } from "@/integrations/supabase/client";

// export const Route = createFileRoute("/_authenticated")({
//   ssr: false,
//   beforeLoad: async () => {
//     const { data, error } = await supabase.auth.getUser();
//     if (error || !data.user) throw redirect({ to: "/auth" });
//     return { user: data.user };
//   },
//   component: () => <Outlet />,
// });


import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { authService } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const token = authService.getToken();

    if (!token) {
      throw redirect({ to: "/auth" });
    }

    // Verify token with backend
    try {
      const res = await fetch("http://localhost:3001/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!data.success) {
        authService.logout();
        throw redirect({ to: "/auth" });
      }

      return { user: data.user };
    } catch {
      authService.logout();
      throw redirect({ to: "/auth" });
    }
  },
  component: () => <Outlet />,
});