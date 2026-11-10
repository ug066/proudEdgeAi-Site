import PhoneInput from "./PhoneInput";

const inputClass =
  "w-full rounded-lg border border-line bg-soft px-4 py-3 text-[15px] text-ink outline-none focus:border-brand";

export default function SignupForm() {
  return (
    <form
      id="signup"
      method="POST"
      action="https://quantryxtech.com/homeMailAction.php"
      className="rounded-2xl border border-line bg-white p-7 shadow-[0_4px_14px_rgba(10,22,38,0.08),0_12px_32px_rgba(10,22,38,0.07)] md:p-8"
    >
      <input type="hidden" name="offername" value="ProudEdgeAI-Site" />
      <h2 className="text-xl font-bold">Create Your Free Account</h2>
      <p className="mt-1.5 text-sm text-muted">
        Start paper trading in minutes. No credit card required.
      </p>
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="first_name" className="mb-1.5 block text-sm font-semibold text-ink">
              First Name
            </label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              placeholder="Enter First Name"
              autoComplete="given-name"
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="last_name" className="mb-1.5 block text-sm font-semibold text-ink">
              Last Name
            </label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              placeholder="Enter Last Name"
              autoComplete="family-name"
              required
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
            required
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
        className="mt-6 w-full rounded-full bg-gradient-to-r from-brand to-brand-2 py-4 text-base font-semibold text-white hover:opacity-90"
      >
        Sign Up Now
      </button>
      <p className="mt-4 text-center text-xs text-muted">Your data stays private. No spam, ever.</p>
    </form>
  );
}
