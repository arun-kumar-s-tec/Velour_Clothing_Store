const BASE_URL = "http://localhost:5001/api/v1";

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

// ─────────────────────────────
// LOGIN
// ─────────────────────────────
export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  console.log("LOGIN RESPONSE:", data);

  if (!data.success) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// ─────────────────────────────
// REGISTER
// ─────────────────────────────
export const registerUser = async (
  name: string,
  email: string,
  password: string,
  confirmPassword: string
) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      password,
      confirmPassword,
    }),
  });

  const data = await res.json();

  console.log("REGISTER RESPONSE:", data);

  if (!data.success) {
    throw new Error(data.message || "Signup failed");
  }

  return data;
};