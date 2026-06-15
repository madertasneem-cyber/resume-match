// const API_URL = import.meta.env.VITE_API_URL;

// export const authService = {
//   async register(email: string, password: string, full_name: string) {
//     const res = await fetch(`${API_URL}/api/auth/register`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password, full_name }),
//     });
//     const data = await res.json();
//     if (data.success) localStorage.setItem("token", data.token);
//     return data;
//   },

//   async login(email: string, password: string) {
//     const res = await fetch(`${API_URL}/api/auth/login`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });
//     const data = await res.json();
//     if (data.success) localStorage.setItem("token", data.token);
//     return data;
//   },

//   logout() {
//     localStorage.removeItem("token");
//     window.location.href = "/";
//   },

//   getToken() {
//     return localStorage.getItem("token");
//   },

//   isLoggedIn() {
//     return !!localStorage.getItem("token");
//   },
// };

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const authService = {
  async register(email: string, password: string, full_name: string) {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, full_name }),
    });
    const data = await res.json();
    if (data.success && data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  async verifyOtp(email: string, otp: string) {
    const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });
    const data = await res.json();
    if (data.success && data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.removeItem("registerEmail");
    }
    return data;
  },

  async login(email: string, password: string) {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.success) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  },

  getToken() {
    return localStorage.getItem("token");
  },

  getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isLoggedIn() {
    return !!localStorage.getItem("token");
  },
};