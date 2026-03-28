import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authenticateUser } from "../../utils/auth";
import { useAuth } from "../../context/AuthContext";
import { roleRoutes } from "../../utils/mockData";
import {
  EyeIcon,
  EyeSlashIcon,
  EnvelopeIcon,
  LockClosedIcon,
  UserCircleIcon,
  AcademicCapIcon,
  ShieldCheckIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

const roles = [
  {
    id: "main-admin",
    name: "Main Admin",
    icon: ShieldCheckIcon,
    accent: "#7C3AED",
  },
  {
    id: "it-admin",
    name: "IT Admin",
    icon: ShieldCheckIcon,
    accent: "#2563EB",
  },
  {
    id: "student-assistant",
    name: "Student Assistant",
    icon: UserCircleIcon,
    accent: "#059669",
  },
  {
    id: "program-assistant",
    name: "Program Assistant",
    icon: UserCircleIcon,
    accent: "#0891B2",
  },
  {
    id: "accountant",
    name: "Accountant",
    icon: UserCircleIcon,
    accent: "#D97706",
  },
  {
    id: "librarian",
    name: "Librarian",
    icon: UserCircleIcon,
    accent: "#4F46E5",
  },
  { id: "student", name: "Student", icon: AcademicCapIcon, accent: "#0D9488" },
  { id: "faculty", name: "Faculty", icon: AcademicCapIcon, accent: "#DC2626" },
];

const demoCredentials = {
  "Main Admin": { email: "admin@college.edu", password: "admin123" },
  Student: { email: "student@college.edu", password: "student123" },
  Faculty: { email: "faculty@college.edu", password: "faculty123" },
  "IT Admin": {},
  "Student Assistant": {
    email: "studentassistant@college.edu",
    password: "sa123",
  },
  "Program Assistant": {
    email: "programassistant@college.edu",
    password: "pa123",
  },
  Librarian: {},
  Accountant: {},
};

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedRole = roles.find((r) => r.name === formData.role);
  const accentColor = selectedRole?.accent ?? "#2563EB";

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await new Promise((resolve) =>
        setTimeout(
          () =>
            resolve(
              authenticateUser(
                formData.email,
                formData.password,
                formData.role,
              ),
            ),
          800,
        ),
      );
      if (result.success) {
        login(result.user);
        if (rememberMe)
          localStorage.setItem(
            "rememberedUser",
            JSON.stringify({ email: formData.email, role: formData.role }),
          );
        navigate(roleRoutes[formData.role]);
      } else {
        setError(result.message);
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .login-root {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          display: flex;
          background: #0A0A0F;
          overflow: hidden;
        }

        /* ── Left decorative panel ── */
        .login-panel {
          display: none;
          position: relative;
          flex: 1;
          background: linear-gradient(135deg, #0F0F1A 0%, #0A0A0F 100%);
          overflow: hidden;
        }
        @media (min-width: 1024px) { .login-panel { display: flex; align-items: center; justify-content: center; } }

        .panel-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .panel-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: .35;
          animation: pulse-glow 6s ease-in-out infinite alternate;
        }
        .panel-glow-1 { width: 360px; height: 360px; top: -80px; left: -80px; background: var(--accent); }
        .panel-glow-2 { width: 260px; height: 260px; bottom: 60px; right: -60px; background: #7C3AED; animation-delay: 2s; }

        @keyframes pulse-glow {
          from { opacity: .25; transform: scale(1); }
          to   { opacity: .5;  transform: scale(1.1); }
        }

        .panel-content { position: relative; z-index: 1; padding: 48px; color: #fff; }
        .panel-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12);
          border-radius: 100px; padding: 6px 14px;
          font-size: 12px; font-weight: 500; letter-spacing: .05em; text-transform: uppercase;
          color: rgba(255,255,255,.6); margin-bottom: 32px;
        }
        .panel-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: blink 1.5s infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }

        .panel-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 3vw, 3rem);
          font-weight: 800; line-height: 1.1;
          margin-bottom: 20px;
        }
        .panel-sub { color: rgba(255,255,255,.45); font-size: 15px; line-height: 1.7; max-width: 340px; }

        .panel-stats { display: flex; gap: 32px; margin-top: 48px; }
        .stat-num {
          font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; color: var(--accent);
        }
        .stat-label { font-size: 12px; color: rgba(255,255,255,.35); margin-top: 2px; }

        /* ── Right form side ── */
        .login-right {
          width: 100%; max-width: 520px; margin: 0 auto;
          display: flex; flex-direction: column; justify-content: center;
          padding: 32px 24px;
          background: #0A0A0F;
        }
        @media (min-width: 1024px) { .login-right { padding: 48px 56px; } }

        .form-card {
          opacity: 0; transform: translateY(20px);
          transition: opacity .5s ease, transform .5s ease;
        }
        .form-card.visible { opacity: 1; transform: translateY(0); }

        .form-eyebrow {
          font-size: 11px; font-weight: 600; letter-spacing: .12em;
          text-transform: uppercase; color: var(--accent);
          margin-bottom: 8px;
        }
        .form-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800;
          color: #fff; margin-bottom: 6px; line-height: 1.15;
        }
        .form-sub { font-size: 14px; color: rgba(255,255,255,.35); margin-bottom: 36px; }

        /* ── Role grid ── */
        .role-label { font-size: 12px; font-weight: 500; color: rgba(255,255,255,.4); letter-spacing: .06em; text-transform: uppercase; margin-bottom: 10px; }
        .role-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 28px; }

        .role-btn {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 6px; padding: 12px 6px;
          border-radius: 12px; border: 1px solid rgba(255,255,255,.07);
          background: rgba(255,255,255,.03);
          cursor: pointer; transition: all .2s;
          color: rgba(255,255,255,.4);
        }
        .role-btn:hover { border-color: rgba(255,255,255,.15); background: rgba(255,255,255,.07); color: rgba(255,255,255,.7); }
        .role-btn.active {
          border-color: var(--role-accent);
          background: color-mix(in srgb, var(--role-accent) 12%, transparent);
          color: var(--role-accent);
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--role-accent) 30%, transparent);
        }
        .role-btn svg { width: 18px; height: 18px; }
        .role-btn span { font-size: 10px; font-weight: 500; text-align: center; line-height: 1.2; }

        /* ── Input fields ── */
        .field + .field { margin-top: 16px; }
        .field-label { display: block; font-size: 12px; font-weight: 500; color: rgba(255,255,255,.4); letter-spacing: .06em; text-transform: uppercase; margin-bottom: 8px; }
        .input-wrap { position: relative; }
        .input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: rgba(255,255,255,.25); pointer-events: none; }
        .input-field {
          width: 100%; padding: 12px 14px 12px 40px;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 10px; color: #fff; font-size: 14px;
          outline: none; transition: border-color .2s, box-shadow .2s;
          font-family: 'DM Sans', sans-serif;
        }
        .input-field::placeholder { color: rgba(255,255,255,.2); }
        .input-field:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent);
          background: rgba(255,255,255,.06);
        }
        .input-toggle { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: rgba(255,255,255,.25); padding: 0; }
        .input-toggle:hover { color: rgba(255,255,255,.6); }
        .input-toggle svg { width: 16px; height: 16px; }

        /* ── Options row ── */
        .options-row { display: flex; align-items: center; justify-content: space-between; margin: 20px 0 24px; }
        .remember-wrap { display: flex; align-items: center; gap: 8px; cursor: pointer; }
        .remember-wrap input[type=checkbox] { accent-color: var(--accent); width: 14px; height: 14px; }
        .remember-wrap span { font-size: 13px; color: rgba(255,255,255,.4); }
        .forgot-btn { background: none; border: none; font-size: 13px; color: rgba(255,255,255,.4); cursor: pointer; font-family: 'DM Sans', sans-serif; transition: color .2s; }
        .forgot-btn:hover { color: var(--accent); }

        /* ── Submit ── */
        .submit-btn {
          width: 100%; padding: 14px;
          background: var(--accent);
          border: none; border-radius: 10px;
          color: #fff; font-size: 15px; font-weight: 600;
          cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
          font-family: 'DM Sans', sans-serif;
          transition: opacity .2s, transform .15s, box-shadow .2s;
          box-shadow: 0 4px 24px color-mix(in srgb, var(--accent) 35%, transparent);
        }
        .submit-btn:hover:not(:disabled) { opacity: .9; transform: translateY(-1px); }
        .submit-btn:active:not(:disabled) { transform: translateY(0); }
        .submit-btn:disabled { opacity: .5; cursor: not-allowed; }
        .submit-btn svg { width: 16px; height: 16px; }

        /* ── Spinner ── */
        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin .7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Error ── */
        .error-box {
          display: flex; align-items: flex-start; gap: 10px;
          background: rgba(220,38,38,.1); border: 1px solid rgba(220,38,38,.25);
          border-radius: 10px; padding: 12px 14px; margin-bottom: 24px;
          animation: shake .3s ease;
          font-size: 13px; color: #FCA5A5;
        }
        .error-box svg { width: 15px; height: 15px; flex-shrink: 0; margin-top: 1px; }

        @keyframes shake {
          0%,100%{transform:translateX(0)}
          20%,60%{transform:translateX(-4px)}
          40%,80%{transform:translateX(4px)}
        }

        /* ── Footer ── */
        .form-footer { margin-top: 28px; text-align: center; font-size: 12px; color: rgba(255,255,255,.2); }
        .form-footer a { color: rgba(255,255,255,.4); text-decoration: none; }
        .form-footer a:hover { color: var(--accent); }

        .divider { display: flex; align-items: center; gap: 12px; margin: 24px 0; }
        .divider-line { flex: 1; height: 1px; background: rgba(255,255,255,.07); }
        .divider-text { font-size: 11px; color: rgba(255,255,255,.2); white-space: nowrap; }
      `}</style>

      <div className="login-root" style={{ "--accent": accentColor }}>
        {/* Left decorative panel */}
        <div className="login-panel">
          <div className="panel-grid" />
          <div
            className="panel-glow panel-glow-1"
            style={{ "--accent": accentColor }}
          />
          <div className="panel-glow panel-glow-2" />
          <div className="panel-content">
            <div className="panel-badge">
              <span
                className="panel-badge-dot"
                style={{ "--accent": accentColor }}
              />
              Secure ERP Portal
            </div>
            <h2 className="panel-heading">
              Manage everything
              <br />
              <span style={{ color: accentColor }}>from one place.</span>
            </h2>
            <p className="panel-sub">
              A unified platform for students, faculty, and administrators.
              Access academics, finance, and resources seamlessly.
            </p>
            <div className="panel-stats">
              <div>
                <div className="stat-num" style={{ color: accentColor }}>
                  8+
                </div>
                <div className="stat-label">User Roles</div>
              </div>
              <div>
                <div className="stat-num" style={{ color: accentColor }}>
                  100%
                </div>
                <div className="stat-label">Secure Access</div>
              </div>
              <div>
                <div className="stat-num" style={{ color: accentColor }}>
                  24/7
                </div>
                <div className="stat-label">Availability</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right form side */}
        <div className="login-right">
          <div className={`form-card ${mounted ? "visible" : ""}`}>
            <div className="form-eyebrow">College ERP System</div>
            <h1 className="form-title">Welcome back</h1>
            <p className="form-sub">Sign in to your portal account</p>

            {error && (
              <div className="error-box">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                {error}
              </div>
            )}

            <div>
              <div className="role-label">Select Role</div>
              <div className="role-grid">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const active = formData.role === role.name;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      className={`role-btn ${active ? "active" : ""}`}
                      style={{ "--role-accent": role.accent }}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, role: role.name }));
                        setError("");
                      }}
                    >
                      <Icon />
                      <span>{role.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label className="field-label">Email</label>
                <div className="input-wrap">
                  <EnvelopeIcon className="input-icon" />
                  <input
                    className="input-field"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@college.edu"
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="field-label">Password</label>
                <div className="input-wrap">
                  <LockClosedIcon className="input-icon" />
                  <input
                    className="input-field"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="input-toggle"
                    onClick={() => setShowPassword((p) => !p)}
                  >
                    {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                  </button>
                </div>
              </div>

              <div className="options-row">
                <label className="remember-wrap">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <button type="button" className="forgot-btn">
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <div className="spinner" />
                    Authenticating…
                  </>
                ) : (
                  <>
                    Sign In
                    <ChevronRightIcon style={{ width: 16, height: 16 }} />
                  </>
                )}
              </button>
            </form>

            <div className="form-footer">
              Protected by end-to-end encryption &nbsp;·&nbsp;{" "}
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
