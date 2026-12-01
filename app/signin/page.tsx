import Link from "next/link";
import {
  TrainFront,
  ArrowLeft,
  Mail,
  LockKeyhole,
  ArrowRight,
  Globe2,
  Users,
} from "lucide-react";

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-[#f5f9f9] text-[#102e3a]">
      <header className="border-b border-[#dce8e8] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-[#003B46] p-2 text-white">
              <TrainFront size={25} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">AFC HUB</h1>
              <p className="text-xs text-[#637780]">
                Connecting the AFC World
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-[#003B46] hover:text-[#08a99e]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
          <div className="bg-[#003B46] p-10 text-white md:p-12">
            <div className="mb-8 inline-flex rounded-xl bg-white/10 p-3">
              <Globe2 size={30} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#51d2c7]">
              Welcome Back
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Your AFC World. Your Community.
            </h2>

            <p className="mt-5 leading-7 text-white/75">
              Sign in to connect with AFC professionals, explore industry
              knowledge, discover innovations and participate in the global
              Automatic Fare Collection community.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-3">
                <Users className="mt-1 shrink-0 text-[#51d2c7]" />
                <div>
                  <h3 className="font-semibold">Global Community</h3>
                  <p className="mt-1 text-sm text-white/65">
                    Connect with people across the AFC industry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe2 className="mt-1 shrink-0 text-[#51d2c7]" />
                <div>
                  <h3 className="font-semibold">Knowledge & Innovation</h3>
                  <p className="mt-1 text-sm text-white/65">
                    Learn, share experience and explore new technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold">Sign In</h2>
            <p className="mt-2 text-sm text-[#637780]">
              Enter your account details to continue.
            </p>

            <form className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>
                <div className="flex items-center rounded-xl border border-[#dce8e8] px-4 focus-within:border-[#08a99e]">
                  <Mail size={18} className="text-[#637780]" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>
                <div className="flex items-center rounded-xl border border-[#dce8e8] px-4 focus-within:border-[#08a99e]">
                  <LockKeyhole size={18} className="text-[#637780]" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="text-right">
                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-[#08a99e] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="button"
                disabled
                className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#003B46] px-5 py-4 font-semibold text-white opacity-70"
              >
                Sign In
                <ArrowRight size={18} />
              </button>

              <p className="text-center text-xs leading-5 text-[#637780]">
                Account authentication will be enabled after the secure
                member login system is connected.
              </p>
            </form>

            <div className="my-7 border-t border-[#e5eeee]" />

            <p className="text-center text-sm text-[#637780]">
              New to AFC HUB?
            </p>

            <Link
              href="/join"
              className="mt-3 flex w-full items-center justify-center rounded-xl border border-[#08a99e] px-5 py-3.5 font-semibold text-[#003B46] transition hover:bg-[#eaf8f7]"
            >
              Join the Community
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#dce8e8] bg-white px-6 py-6 text-center text-sm text-[#637780]">
        © {new Date().getFullYear()} AFC HUB. Connecting the AFC World.
        <span className="mx-2">|</span>
        Website Version 1.0 | Sign In
      </footer>
    </main>
  );
}

