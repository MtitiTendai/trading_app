const API_URL = "http://localhost:5000"; 

// Signup
export const signup = async (userData) => {
  try {
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    return await res.json();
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

    if (res.ok && data.token) {
      // store JWT in localStorage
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

// ✅ Get current logged-in user info
export const getUser = async () => {
  const token = getToken();
  if (!token) throw new Error("No token found");

  try {
    const res = await fetch(`${API_URL}/api/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch user info");
    }

    return await res.json(); // Should return { id, username, email, photo }
  } catch (err) {
    console.error("Get user error:", err);
    throw err;
  }
};
