import { Link } from "react-router-dom";
import { ArrowRight, Gem, Mail, Lock } from "lucide-react";
import { WordmineLogo } from "../components/WordMineLogo";

function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-md flex-col items-center">

        {/* Brand */}
        <WordmineLogo
          iconClassName="h-11 w-11"
          className="gap-3 [&>span:last-child]:text-2xl"
        />

        <p className="mt-4 text-center text-pretty text-base text-muted-foreground">
          Mine valuable words, make them yours.
        </p>

        {/* Login Card */}
        <div className="mt-8 w-full rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h1 className="text-lg font-bold text-foreground">
            Welcome back
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to continue mining.
          </p>

          <form className="mt-6 flex flex-col gap-4">

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                />
              </div>
            </div>

            <Link
              to="/dashboard"
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Log in
            </Link>

          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}

            <Link
              to="/dashboard"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
          <Gem className="h-3.5 w-3.5" />
          <span>
            Turn everyday sentences into a personal vocabulary mine.
          </span>
        </div>

        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Explore the demo
          <ArrowRight className="h-4 w-4" />
        </Link>

      </div>
    </main>
  );
}

export default LandingPage;