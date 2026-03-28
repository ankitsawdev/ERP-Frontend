import { mockUsers } from "./mockData";

export const authenticateUser = (email, password, role) => {
  const user = mockUsers.find(
    (u) => u.email === email && u.password === password && u.role === role
  );
  
  if (user) {
    // Store user data in localStorage
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isAuthenticated", "true");
    return { success: true, user };
  }
  
  return { success: false, message: "Invalid credentials or role mismatch" };
};

export const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("isAuthenticated");
};

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return localStorage.getItem("isAuthenticated") === "true";
};