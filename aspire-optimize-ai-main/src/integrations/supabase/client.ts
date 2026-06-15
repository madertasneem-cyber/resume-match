
// Supabase replaced with PostgreSQL + JWT auth
// This stub prevents import errors during migration

export const supabase = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ error: { message: "Use new auth system" } }),
    signUp: async () => ({ error: { message: "Use new auth system" } }),
  }
} as any;