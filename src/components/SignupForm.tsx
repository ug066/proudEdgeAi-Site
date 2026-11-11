"use client";

import { useState } from "react";
import Link from "next/link";
import PhoneInput from "./PhoneInput";

const inputClass =
  "w-full rounded-lg border border-line bg-soft px-4 py-3 text-[15px] text-ink outline-none focus:border-brand";

export default function SignupForm() {
  const [agreed, setAgreed] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [debug, setDebug] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    if (!agreed) {
      setMessage({ text: "Please accept the Terms And Conditions.", ok: false });
      return;
    }

    const firstName =
      (document.getElementById("firstName") as HTMLInputElement | null)?.value.trim() ?? "";
    const lastName =
      (document.getElementById("lastName") as HTMLInputElement | null)?.value.trim() ?? "";
    const email =
      (document.getElementById("email") as HTMLInputElement | null)?.value.trim() ?? "";
    const phone =
      (document.getElementById("phone") as HTMLInputElement | null)?.value.trim() ?? "";

    if (!firstName) {
      setMessage({ text: "Please enter your first name.", ok: false });
      return;
    }
    if (!lastName) {
      setMessage({ text: "Please enter your last name.", ok: false });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ text: "Please enter a valid email address.", ok: false });
      return;
    }
    if (!/^\+?\d[\d\s]*$/.test(phone) || phone.length < 6) {
      setMessage({ text: "Please enter a valid phone number.", ok: false });
      return;
    }

    setLoading(true);
    setMessage(null);
    setDebug(null);

    const params = new URLSearchParams();
    params.append("firstName", firstName);
    params.append("lastName", lastName);
    params.append("email", email);
    params.append("phone", phone);
    params.append("offerName", "ProudEdgeAI-Site");

    try {
      const response = await fetch("https://quantryxtech.com/homeMailAction.php", {
        method: "POST",
        body: params,
      });
      const raw = await response.text();
      let json: Record<string, unknown> = {};
      try {
        json = JSON.parse(raw);
      } catch {
        json = {};
      }
      const ok = json.status === "success" || json.success === true;
      setMessage({
        text:
          (typeof json.message === "string" && json.message) ||
          (ok ? "Your account request was sent." : "Something went wrong. Please try again."),
        ok,
      });
      if (!ok) {
        setDebug(raw);
      }
      if (ok) {
        const redirect = json.redirect || json.redirect_url || json.apiRedirectUrl;
        if (typeof redirect === "string" && redirect) {
          window.location.href = redirect;
        }
      }
    } catch (error) {
      setMessage({
        text:
          error instanceof Error
            ? `Could not reach the server. ${error.message}`
            : "Could not reach the server. Please try again.",
        ok: false,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      id="signup"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-white p-7 shadow-[0_4px_14px_rgba(10,22,38,0.08),0_12px_32px_rgba(10,22,38,0.07)] md:p-8"
    >
      <h2 className="text-xl font-bold">Create Your Free Account</h2>
      <p className="mt-1.5 text-sm text-muted">
        Start paper trading in minutes. No credit card required.
      </p>
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-1.5 block text-sm font-semibold text-ink">
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="Enter First Name"
              autoComplete="given-name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="lastName" className="mb-1.5 block text-sm font-semibold text-ink">
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Enter Last Name"
              autoComplete="family-name"
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your Email"
            autoComplete="email"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
            Phone
          </label>
          <PhoneInput />
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-brand to-brand-2 py-4 text-base font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Sign Up Now"}
      </button>
      {message && (
        <p
          className={`mt-3 text-center text-sm font-semibold ${
            message.ok ? "text-brand" : "text-[#e5484d]"
          }`}
        >
          {message.text}
        </p>
      )}
      {debug && (
        <details className="mt-3 rounded-lg bg-soft p-3">
          <summary className="cursor-pointer text-xs font-semibold text-muted">
            Show Technical Details
          </summary>
          <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap break-all text-[10px] leading-relaxed text-muted">
            {debug}
          </pre>
        </details>
      )}
      <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs text-muted">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-line accent-brand"
        />
        <span>
          By signing up, you agree to our{" "}
          <Link href="/terms-of-service" className="font-semibold text-brand hover:text-brand-2">
            Terms And Conditions
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="font-semibold text-brand hover:text-brand-2">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
    </form>
  );
}
