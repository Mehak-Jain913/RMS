import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Plus, Search, MapPin, Users, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { JobStatusBadge } from "@/components/status-badges";
import { useJobs } from "@/hooks/apiHooks";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/_app/jobs/")({
  head: () => ({ meta: [{ title: "Jobs — Talently" }] }),
  component: JobsPage,
});

function JobsPage() {
  const { data: jobsList = [], isLoading } = useJobs();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = useMemo(
    () =>
      jobsList.filter(
        (j) =>
          (!q || j.title.toLowerCase().includes(q.toLowerCase())) &&
          (status === "all" || j.status === status),
      ),
    [jobsList, q, status],
  );

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Jobs</h1>
          <p className="text-sm text-muted-foreground">Manage open requisitions and postings.</p>
        </div>
        <Button asChild>
          <Link to="/jobs/create">
            <Plus className="h-4 w-4" /> Create job
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative flex-1 min-w-60">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search jobs…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={status} onValueChange={(v) => setStatus(v)}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((j) => (
          <Card key={j.id} className="group transition hover:border-primary/40 hover:shadow-md">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold leading-tight">{j.title}</h3>
                  <p className="text-sm text-muted-foreground">{j.department}</p>
                </div>
                <JobStatusBadge status={j.status} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {j.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  {j.type}
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  {j.applicants} applicants
                </div>
                <div className="flex items-center gap-1.5">📅 {j.posted}</div>
              </div>
              <div className="flex items-center justify-between border-t pt-4">
                <Badge variant="secondary">{j.salary}</Badge>
                <Button size="sm" variant="ghost">
                  View pipeline
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
