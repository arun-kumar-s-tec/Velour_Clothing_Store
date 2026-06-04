import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { loginUser, registerUser } from "../api/auth";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import modelImage from "../assets/auth-model.png";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const token = useAuthStore((s) => s.token);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // 🚀 auto redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);

  try {
    const res = isLogin
      ? await loginUser(email, password)
      : await registerUser(name, email, password, confirmPassword);

    const { user, tokens } = res.data;

    setAuth(user, tokens.accessToken);

    navigate("/");
  } catch (err: any) {
    alert(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f4ef] px-4">

      <div className="w-full max-w-5xl bg-white shadow-2xl grid md:grid-cols-2 rounded-2xl overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="hidden md:block relative">
          <img
            src={modelImage}
            className="w-full h-full object-cover aspect-square"
            alt="fashion"
          />

          <div className="absolute inset-0 bg-black/30 flex items-end p-8 text-white">
            <div>
              <h1 className="text-4xl font-light">VELOUR</h1>
              <p className="text-sm text-white/80">
                Premium Fashion. Timeless Elegance.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="p-10 flex flex-col justify-center">

          <h2 className="text-3xl font-semibold text-gray-800">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          <p className="text-gray-500 text-sm mt-2 mb-6">
            {isLogin
              ? "Login to continue your fashion journey"
              : "Join VELOUR and explore premium collections"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {!isLogin && (
              <input
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-4 py-3 rounded-lg"
              />
            )}

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border px-4 py-3 rounded-lg"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {!isLogin && (
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border px-4 py-3 rounded-lg"
              />
            )}

            <button
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg"
            >
              {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm">
            {isLogin ? "New here?" : "Already have an account?"}

            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 underline font-medium"
            >
              {isLogin ? "Sign up" : "Login"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}