import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Clock, Video, Phone, Building2, Code2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useInterviews } from "@/hooks/apiHooks";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/interviews")({
  head: () => ({ meta: [{ title: "Interviews — Talently" }] }),
  component: InterviewsPage,
});

const typeIcon = { Phone, Video, "On-site": Building2, Technical: Code2 };
const statusStyles = {
  scheduled: "bg-primary/15 text-primary border-primary/20",
  completed: "bg-success/15 text-success border-success/30",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
};

function InterviewsPage() {
  const { data: interviewsList = [], isLoading } = useInterviews();
  const upcoming = interviewsList.filter((i) => i.status === "scheduled");
  const past = interviewsList.filter((i) => i.status !== "scheduled");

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
          <h1 className="font-display text-3xl font-semibold tracking-tight">Interviews</h1>
          <p className="text-sm text-muted-foreground">
            {upcoming.length} upcoming · {past.length} completed
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" /> Schedule interview
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { l: "Today", v: 4, c: "primary" },
          { l: "This week", v: 12, c: "info" },
          { l: "Pending feedback", v: 6, c: "warning" },
          { l: "Avg. duration", v: "45m", c: "success" },
        ].map((s, i) => (
          <Card key={i}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{s.l}</p>
              <p className="mt-1 font-display text-3xl font-semibold">{s.v}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming interviews</CardTitle>
          <CardDescription>Confirmed sessions in the next 14 days.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcoming.map((i) => {
            const Icon = typeIcon[i.type];
            return (
              <div
                key={i.id}
                className="flex flex-wrap items-center gap-4 rounded-lg border p-4 transition hover:bg-accent/40"
              >
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Calendar className="h-4 w-4" />
                  <span className="text-[10px] font-semibold">
                    {new Date(i.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{i.candidate[0]}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{i.candidate}</p>
                  <p className="text-xs text-muted-foreground">
                    {i.role} · with {i.interviewer}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {i.time}
                </div>
                <Badge variant="outline" className="gap-1">
                  <Icon className="h-3 w-3" />
                  {i.type}
                </Badge>
                <Badge variant="outline" className={cn("capitalize", statusStyles[i.status])}>
                  {i.status}
                </Badge>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Reschedule
                  </Button>
                  <Button size="sm">Join</Button>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Past interviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {past.map((i) => {
            const Icon = typeIcon[i.type];
            return (
              <div key={i.id} className="flex flex-wrap items-center gap-4 rounded-lg border p-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{i.candidate[0]}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{i.candidate}</p>
                  <p className="text-xs text-muted-foreground">{i.role}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(i.date).toLocaleDateString()} · {i.time}
                </span>
                <Badge variant="outline" className="gap-1">
                  <Icon className="h-3 w-3" />
                  {i.type}
                </Badge>
                <Badge variant="outline" className={cn("capitalize", statusStyles[i.status])}>
                  {i.status}
                </Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
