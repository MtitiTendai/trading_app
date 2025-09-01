// authService.js
const API_URL = "http://localhost:5000";

// Signup
export const signup = async (userData) => {
  try {
    const isFormData = typeof FormData !== "undefined" && userData instanceof FormData;

    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: isFormData ? {} : { "Content-Type": "application/json" },
      body: isFormData ? userData : JSON.stringify(userData),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Signup failed");
    }
    return data;
  } catch (err) {
    console.error("Signup error:", err);
    throw err;
  }
};

// Login
export const login = async (credentials) => {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || data.message || "Login failed");
    }

    if (data.token) {
      localStorage.setItem("token", data.token);
    }
    return data;
  } catch (err) {
    console.error("Login error:", err);
    throw err;
  }
};

// Logout
export const logout = () => {
  localStorage.removeItem("token");
};

// Get current user token
export const getToken = () => {
  return localStorage.getItem("token");
};

// Get current logged-in user info
export const getUser = async () => {
  const token = getToken();
  if (!token) throw new Error("No token found");

  try {
    const res = await fetch(`${API_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (!res.ok) {
      if (res.status === 401) logout();
      throw new Error(data.error || "Failed to fetch user info");
    }

    return data; // { id, username, email, ... }
  } catch (err) {
    console.error("Get user error:", err);
    throw err;
  }
};

