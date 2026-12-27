import { useState } from "react";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  GraduationCap,
  Sparkles,
  LogIn,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { demoCredentials } from "../services/authService";
import { ThemeButton } from "../hooks/useTheme";
import Brand from "../components/layout/Brand";
import IceScene3D from "../components/ui/IceScene3D";
export default function Login() {
  const { login, user } = useAuth(),
    location = useLocation();
  const [form, set] = useState({ email: "", password: "" });
  const [visible, show] = useState(false),
    [busy, pending] = useState(false),
    [error, report] = useState("");
  if (user) return <Navigate replace to={location.state?.from || "/"} />;
  async function submit(e) {
    e.preventDefault();
    pending(true);
    report("");
    try {
      await login(form.email, form.password);
    } catch (e) {
      report(e.message);
    } finally {
      pending(false);
    }
  }
  return (
    <main className="login">
      <header>
        <Brand />
        <div className="flex items-center gap-5">
          <span className="hud online">
            <i />
            System online
          </span>
          <ThemeButton />
        </div>
      </header>
      <div className="login-body">
        <section className="vista">
          <IceScene3D />
          <div className="vista-text">
            <h2>Smart Classroom</h2>
            <p>Monitor attendance, energy, and devices in real time.</p>
          </div>
        </section>
        <motion.form
          onSubmit={submit}
          className="portal glass"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="cap">
            <GraduationCap size={29} strokeWidth={1.65} />
          </div>
          <h1>Teacher Portal</h1>
          <p>Sign in to access your dashboard.</p>
          <label htmlFor="email">Email address</label>
          <div className="input-icon">
            <Mail />
            <input
              id="email"
              type="email"
              required
              placeholder="teacher@college.edu"
              autoComplete="username"
              value={form.email}
              onChange={(e) => set({ ...form, email: e.target.value })}
            />
          </div>
          <label htmlFor="password">Password</label>
          <div className="input-icon">
            <LockKeyhole />
            <input
              id="password"
              type={visible ? "text" : "password"}
              required
              placeholder="Enter your password"
              autoComplete="current-password"
              value={form.password}
              onChange={(e) => set({ ...form, password: e.target.value })}
            />
            <button
              className="icon-btn"
              type="button"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => show(!visible)}
            >
              {visible ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <button className="primary" disabled={busy}>
            {busy ? "Signing in…" : "Sign In"}
            <LogIn size={18} />
          </button>
          <div className="divider hud">or</div>
          <button
            type="button"
            className="secondary"
            disabled={busy}
            onClick={() => {
              set(demoCredentials());
              report("");
              show(false);
            }}
          >
            <Sparkles size={18} className="cyan" />
            Use Demo Credentials
          </button>
        </motion.form>
      </div>
      <footer className="hud">
        <span>
          <ShieldCheck size={16} /> Teacher access only
        </span>
        <span>
          Polar OS <b>//</b> v1.0
        </span>
      </footer>
    </main>
  );
}
