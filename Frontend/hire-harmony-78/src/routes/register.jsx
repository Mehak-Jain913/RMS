import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Talently" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center p-6 md:p-12">
        <Card className="w-full max-w-md border-none shadow-none">
          <CardContent className="space-y-6 p-0">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-semibold">Talently</span>
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold">Create your workspace</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Get started free — no credit card required.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoading(true);
                setTimeout(() => {
                  toast.success("Workspace created!");
                  navigate({ to: "/dashboard" });
                }, 700);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="fn">First name</Label>
                  <Input id="fn" defaultValue="Avery" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ln">Last name</Label>
                  <Input id="ln" defaultValue="Stone" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" defaultValue="Acme Inc." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work email</Label>
                <Input id="email" type="email" defaultValue="avery@acme.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pw">Password</Label>
                <Input id="pw" type="password" defaultValue="••••••••" required />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  "Creating workspace…"
                ) : (
                  <>
                    Create account <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="hidden flex-col justify-between bg-gradient-to-bl from-chart-3 via-primary to-chart-1 p-12 text-primary-foreground lg:flex">
        <div />
        <div className="space-y-6">
          <h1 className="font-display text-5xl font-bold leading-tight">
            Built for modern hiring teams.
          </h1>
          <p className="max-w-md text-lg text-primary-foreground/85">
            Pipelines, scorecards, scheduling, analytics — every workflow your recruiting team
            needs, beautifully unified.
          </p>
          <ul className="space-y-2 text-sm text-primary-foreground/90">
            <li>✓ AI-powered candidate matching</li>
            <li>✓ Collaborative scorecards & feedback</li>
            <li>✓ One-click interview scheduling</li>
            <li>✓ Real-time pipeline analytics</li>
          </ul>
        </div>
        <p className="text-sm text-primary-foreground/70">© 2026 Talently Inc.</p>
      </div>
    </div>
  );
}
