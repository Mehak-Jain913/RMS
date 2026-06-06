import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Talently" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-gradient-to-br from-primary via-primary to-chart-1 p-12 text-primary-foreground lg:flex">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-semibold">Talently</span>
        </div>
        <div className="space-y-6">
          <h1 className="font-display text-5xl font-bold leading-tight">
            Hire smarter with AI-powered recruiting.
          </h1>
          <p className="max-w-md text-lg text-primary-foreground/85">
            One workspace for every candidate, interview, and offer — backed by intelligent matching
            that surfaces the best fit in seconds.
          </p>
          <div className="flex gap-8 pt-4">
            <div>
              <p className="font-display text-3xl font-bold">12k+</p>
              <p className="text-sm text-primary-foreground/75">Hires made</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold">98%</p>
              <p className="text-sm text-primary-foreground/75">Match accuracy</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold">4.9</p>
              <p className="text-sm text-primary-foreground/75">Customer rating</p>
            </div>
          </div>
        </div>
        <p className="text-sm text-primary-foreground/70">© 2026 Talently Inc.</p>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <Card className="w-full max-w-md border-none shadow-none">
          <CardContent className="space-y-6 p-0">
            <div>
              <h2 className="font-display text-3xl font-semibold">Welcome back</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Sign in to continue to your workspace.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoading(true);
                setTimeout(() => {
                  toast.success("Welcome back, Avery!");
                  navigate({ to: "/dashboard" });
                }, 600);
              }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="email">Work email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    defaultValue="avery@talently.co"
                    required
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a className="text-xs text-primary hover:underline" href="#">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    defaultValue="demopassword"
                    required
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="remember" defaultChecked />
                <Label htmlFor="remember" className="text-sm font-normal">
                  Remember me for 30 days
                </Label>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  "Signing in…"
                ) : (
                  <>
                    Sign in <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" type="button">
                Google
              </Button>
              <Button variant="outline" type="button">
                Microsoft
              </Button>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/register" className="font-medium text-primary hover:underline">
                Create one
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
