"use client";

import { useState, type FormEvent } from "react";
import { LocalizedLink as Link } from "./localized-link";
import { useRouter } from "next/navigation";
import { localizedHref } from "@/lib/i18n";
import { Eye, EyeOff, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/uploaded/logo.asset.json";
import { demoProfile, passwordScore } from "@/lib/checkout";
import { useCheckout } from "./checkout-store";
import { useStore } from "./store";

type Mode = "login" | "register" | "forgot-password" | "reset-password";

const authImages: Record<Mode, string> = {
  login: "/assets/home/campaign.jpg",
  register: "/assets/home/lookbook.jpg",
  "forgot-password": "/assets/home/heritage.jpg",
  "reset-password": "/assets/collections/grand-super-wax.jpg",
};

function PasswordField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="field">
      <div className="password-input">
        <input
          aria-label={label}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          autoComplete="off"
          placeholder={label}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </Button>
      </div>
    </div>
  );
}

function Strength({ password }: { password: string }) {
  const score = passwordScore(password);
  return (
    <div className="password-strength">
      <div>
        <progress max={5} value={score} />
        <span>{score < 3 ? "Weak" : score < 5 ? "Good" : "Strong"}</span>
      </div>
      <p>8+ characters, uppercase, lowercase, number and symbol.</p>
    </div>
  );
}

export function AuthPage({ mode }: { mode: Mode }) {
  const { enterDemo } = useCheckout();
  const { bag, localeCode } = useStore();
  const router = useRouter();

  const [password, setPassword] = useState("DemoOnly!24");
  const [confirm, setConfirm] = useState("DemoOnly!24");
  const [firstName, setFirstName] = useState(demoProfile.firstName);
  const [lastName, setLastName] = useState(demoProfile.lastName);
  const [email, setEmail] = useState(demoProfile.email);
  const [username, setUsername] = useState(demoProfile.username);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [oauth, setOauth] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "register") {
      if (!firstName.trim() || !lastName.trim()) { setError("Enter your first and last name."); return; }
      if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) { setError("Use 3–24 letters, numbers or underscores for your username."); return; }
      if (!terms) { setError("Accept the terms to continue."); return; }
    }
    if (mode === "register" || mode === "reset-password") {
      if (passwordScore(password) < 5) { setError("Use at least 8 characters including uppercase, lowercase, a number and a symbol."); return; }
      if (password !== confirm) { setError("Passwords do not match."); return; }
    }
    if (mode === "forgot-password" || mode === "reset-password") { setSuccess(true); setPassword(""); setConfirm(""); return; }
    setPassword(""); setConfirm(""); enterDemo();
    router.push(localizedHref(localeCode, bag.length ? "/checkout/information" : "/account"));
  }

  const titles: Record<Mode, string> = {
    login: "Welcome back.",
    register: "A world of your own.",
    "forgot-password": "Forgot your password?",
    "reset-password": "A fresh start.",
  };

  const subtitles: Record<Mode, string> = {
    login: "Your next story is waiting.",
    register: "Create space for your favourite designs and stories.",
    "forgot-password": "Return to your world of original prints.",
    "reset-password": "Return to your world of original prints.",
  };

  return (
    <div className="auth-shell">
      {/* Left column — form */}
      <div className="auth-left">
        {/* Logo */}
        <div className="auth-logo-row">
          <Link href="/" aria-label="Vlisco home">
            <img src={logo.url} alt="Vlisco" className="auth-logo" />
          </Link>
        </div>

        {/* Form panel */}
        <div className="auth-form-wrap">
          <div className="auth-form-inner">
            <p className="eyebrow mb-3">Your Vlisco world</p>
            <h1 className="auth-title">{titles[mode]}</h1>
            <p className="auth-intro">{subtitles[mode]}</p>
            <p className="demo-banner">
              Demo only. Use the sample details below, not real credentials. No real account is created.
            </p>

            {success ? (
              <div className="auth-success" role="status">
                <Check size={28} />
                <h2>{mode === "forgot-password" ? "Reset request previewed." : "Reset preview complete."}</h2>
                <p>
                  {mode === "forgot-password"
                    ? `No email was sent to ${email}. You can preview the reset screen below.`
                    : "No real password was changed or stored."}
                </p>
                {mode === "forgot-password" && (
                  <Button variant="editorial" asChild>
                    <Link href="/reset-password">Preview password reset <ArrowRight size={14} /></Link>
                  </Button>
                )}
                <Link href="/login" className="editorial-link">Return to login</Link>
              </div>
            ) : (
              <form onSubmit={submit}>
                {mode === "register" && (
                  <>
                    <div className="form-grid">
                      <div className="field"><input placeholder="First name" required value={firstName} onChange={(e) => setFirstName(e.target.value)} /></div>
                      <div className="field"><input placeholder="Last name" required value={lastName} onChange={(e) => setLastName(e.target.value)} /></div>
                    </div>
                    <div className="field"><input placeholder="Username" required value={username} onChange={(e) => setUsername(e.target.value)} /></div>
                  </>
                )}
                {mode !== "reset-password" && (
                  <div className="field">
                    <input
                      type={mode === "login" ? "text" : "email"}
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="off"
                      placeholder={mode === "login" ? "Username or email" : "Email"}
                    />
                  </div>
                )}
                {mode !== "forgot-password" && (
                  <PasswordField
                    label={mode === "reset-password" ? "New password" : "Password"}
                    value={password}
                    onChange={setPassword}
                  />
                )}
                {mode === "reset-password" && <Strength password={password} />}
                {(mode === "register" || mode === "reset-password") && (
                  <PasswordField label="Confirm password" value={confirm} onChange={setConfirm} />
                )}
                {mode === "login" && (
                  <div className="flex justify-between items-center gap-4 mb-7">
                    <label className="check-label">
                      <input type="checkbox" />Remember me{" "}
                      <span className="text-muted-foreground">(demo session)</span>
                    </label>
                    <Link href="/forgot-password" className="text-xs underline">Forgot password?</Link>
                  </div>
                )}
                {mode === "register" && (
                  <label className="check-label mb-6">
                    <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
                    <span>
                      I accept the{" "}
                      <a href="https://vlisco.com/policies/terms-of-service" target="_blank" rel="noreferrer" className="underline">terms & conditions</a>
                      {" "}and{" "}
                      <a href="https://vlisco.com/policies/privacy-policy" target="_blank" rel="noreferrer" className="underline">privacy policy</a>.
                    </span>
                  </label>
                )}
                {error && <p className="form-error" role="alert">{error}</p>}
                <Button type="submit" variant="editorial" className="w-full">
                  {mode === "login" ? "Log in to demo account"
                    : mode === "register" ? "Create demo account"
                    : mode === "forgot-password" ? "Preview reset request"
                    : "Preview password reset"}
                  <ArrowRight size={14} />
                </Button>
              </form>
            )}

            {(mode === "login" || mode === "register") && (
              <>
                <div className="auth-divider">or</div>
                <Button variant="outline" className="google-button w-full" onClick={() => setOauth(true)}>
                  <span className="google-mark" aria-hidden="true">G</span>
                  Continue with Google
                </Button>
                {oauth && (
                  <p className="text-xs text-muted-foreground mt-4" role="status">
                    Google sign-in is not connected. No authentication has occurred. Continue with the demo account above.
                  </p>
                )}
                <p className="text-xs mt-7">
                  {mode === "login"
                    ? <> New to Vlisco? <Link href="/register" className="underline">Create account</Link></>
                    : <>Already have an account? <Link href="/login" className="underline">Log in</Link></>}
                </p>
                <Link href={bag.length ? "/checkout/information" : "/products"} className="editorial-link mt-6">
                  Continue as guest <ArrowRight size={14} />
                </Link>
              </>
            )}

            {(mode === "forgot-password" || mode === "reset-password") && !success && (
              <Link href="/login" className="editorial-link mt-6">Return to login</Link>
            )}
          </div>
        </div>
      </div>

      {/* Right column — full-bleed image */}
      <div className="auth-right">
        <img
          src={authImages[mode]}
          alt=""
          aria-hidden="true"
          className="auth-panel-image"
        />
        <div className="auth-panel-overlay" />
        <p className="auth-panel-caption eyebrow">The Original Prints · Since 1846</p>
      </div>
    </div>
  );
}
