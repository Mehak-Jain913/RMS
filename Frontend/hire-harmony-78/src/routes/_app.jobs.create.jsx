import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/_app/jobs/create")({
  head: () => ({ meta: [{ title: "Create job — Talently" }] }),
  component: CreateJobPage,
});

function CreateJobPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link to="/jobs">
          <ArrowLeft className="h-4 w-4" /> Back to jobs
        </Link>
      </Button>
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Create a new job</h1>
        <p className="text-sm text-muted-foreground">
          Post a role and start collecting applications today.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setLoading(true);
          setTimeout(() => {
            toast.success("Job created and published!");
            navigate({ to: "/jobs" });
          }, 700);
        }}
        className="space-y-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>Basics</CardTitle>
            <CardDescription>Core details about the role.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="title">Job title</Label>
              <Input id="title" placeholder="e.g. Senior Frontend Engineer" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dept">Department</Label>
              <Select defaultValue="engineering">
                <SelectTrigger id="dept">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="product">Product</SelectItem>
                  <SelectItem value="data">Data</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Employment type</Label>
              <Select defaultValue="full">
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full-time</SelectItem>
                  <SelectItem value="part">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="loc">Location</Label>
              <Input id="loc" placeholder="Remote, NYC, etc." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary">Salary range</Label>
              <Input id="salary" placeholder="$120k – $160k" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Job description <Sparkles className="h-4 w-4 text-primary" />
            </CardTitle>
            <CardDescription>Or let AI draft this for you in seconds.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              rows={10}
              placeholder="Describe the role, responsibilities, and qualifications…"
            />
            <Button type="button" variant="outline" size="sm">
              <Sparkles className="h-4 w-4" /> Generate with AI
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hiring team</CardTitle>
            <CardDescription>Who will manage this requisition.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Hiring manager</Label>
              <Input defaultValue="Alex Kim" />
            </div>
            <div className="space-y-2">
              <Label>Recruiter</Label>
              <Input defaultValue="Avery Stone" />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button asChild variant="outline" type="button">
            <Link to="/jobs">Cancel</Link>
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Publishing…" : "Publish job"}
          </Button>
        </div>
      </form>
    </div>
  );
}
