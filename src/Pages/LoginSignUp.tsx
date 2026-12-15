import { useState, type FormEvent } from "react";

function LoginSignUp() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (!loginEmail.includes("@")) {
      setMessage("Please enter a valid university email.");
      return;
    }

    if (loginPassword.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setMessage("Login form validation passed.");
  };

  const handleSignUp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (name.trim() === "") {
      setMessage("Please enter your full name.");
      return;
    }

    if (!signupEmail.includes("@")) {
      setMessage("Please enter a valid university email.");
      return;
    }

    if (signupPassword.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (signupPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage("Sign Up form validation passed.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-light-surface px-5 py-10">
      <div className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface-container p-7 shadow-sm">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-forest-green">
            Student Account
          </h1>
          <p className="mt-2 text-light-on-surface-variant">
            Sign in or create a student account to manage your listings.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 grid grid-cols-2 gap-2 rounded bg-light-surface-container-high p-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab("login");
              setMessage("");
            }}
            className={`rounded px-4 py-2 font-semibold ${
              activeTab === "login"
                ? "bg-forest-green text-white"
                : "text-navy-blue hover:bg-light-surface-container"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("signup");
              setMessage("");
            }}
            className={`rounded px-4 py-2 font-semibold ${
              activeTab === "signup"
                ? "bg-forest-green text-white"
                : "text-navy-blue hover:bg-light-surface-container"
            }`}
          >
            Sign Up
          </button>
        </div>

        {message && (
          <p className="mb-5 rounded border border-light-outline-variant bg-found-bg p-3 text-sm text-on-found-bg">
            {message}
          </p>
        )}

        {activeTab === "login" ? (
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div>
              <label className="mb-2 block font-semibold text-navy-blue">
                University email *
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full rounded border border-light-outline px-3 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-navy-blue">
                Password *
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded border border-light-outline px-3 py-3"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-lime-green px-5 py-3 font-bold text-on-lime-green hover:bg-light-secondary-container"
            >
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignUp} className="flex flex-col gap-5">
            <div>
              <label className="mb-2 block font-semibold text-navy-blue">
                Full name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded border border-light-outline px-3 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-navy-blue">
                University email *
              </label>
              <input
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full rounded border border-light-outline px-3 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-navy-blue">
                Password *
              </label>
              <input
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded border border-light-outline px-3 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-navy-blue">
                Confirm password *
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full rounded border border-light-outline px-3 py-3"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-lime-green px-5 py-3 font-bold text-on-lime-green hover:bg-light-secondary-container"
            >
              Sign Up
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default LoginSignUp;