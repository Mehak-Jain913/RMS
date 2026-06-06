import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  ArrowLeft,
  Download,
  Star,
  MessageSquare,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CandidateStatusBadge } from "@/components/status-badges";
import { candidateService } from "@/services/candidateService";

export const Route = createFileRoute("/_app/candidates/$id")({
  head: () => ({ meta: [{ title: "Candidate — Talently" }] }),
  loader: async ({ params }) => {
    try {
      const candidate = await candidateService.getCandidateById(params.id);
      return { candidate };
    } catch (err) {
      throw notFound();
    }
  },
  component: CandidateProfile,
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <p className="text-muted-foreground">Candidate not found.</p>
      <Button asChild variant="link">
        <Link to="/candidates">Back to candidates</Link>
      </Button>
    </div>
  ),
});

function CandidateProfile() {
  const { candidate: c } = Route.useLoaderData();
  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link to="/candidates">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="space-y-4 p-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 ring-4 ring-primary/10">
                <AvatarImage src={c.avatar} />
                <AvatarFallback>{c.name[0]}</AvatarFallback>
              </Avatar>
              <h2 className="mt-4 font-display text-xl font-semibold">{c.name}</h2>
              <p className="text-sm text-muted-foreground">{c.role}</p>
              <div className="mt-3 flex items-center gap-2">
                <CandidateStatusBadge status={c.status} />
                <Badge variant="secondary">{c.source}</Badge>
              </div>
            </div>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" /> {c.email}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" /> {c.phone}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" /> {c.location}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4" /> {c.experience} years experience
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" /> Applied{" "}
                {new Date(c.appliedAt).toLocaleDateString()}
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">AI match score</span>
                <span className="font-semibold text-primary">{c.matchScore}%</span>
              </div>
              <Progress value={c.matchScore} className="h-2" />
            </div>
            <div className="flex gap-2 pt-2">
              <Button className="flex-1">
                <MessageSquare className="h-4 w-4" /> Message
              </Button>
              <Button variant="outline" size="icon">
                <Download className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Star className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
              <CardDescription>AI-generated overview based on resume and history.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {c.skills.map((s) => (
                  <Badge key={s} variant="secondary" className="rounded-md">
                    {s}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Tabs defaultValue="activity">
                <TabsList className="m-4">
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="experience">Experience</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                  <TabsTrigger value="files">Files</TabsTrigger>
                </TabsList>
                <TabsContent value="activity" className="space-y-3 px-6 pb-6">
                  {[
                    { d: "Today", t: "Application received via LinkedIn" },
                    { d: "Yesterday", t: "AI screening completed · 92% match" },
                    { d: "3 days ago", t: "Phone screen scheduled with Alex Kim" },
                    { d: "1 week ago", t: "Profile added to talent pool" },
                  ].map((a, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 border-l-2 border-primary/30 pl-4"
                    >
                      <div>
                        <p className="text-sm">{a.t}</p>
                        <p className="text-xs text-muted-foreground">{a.d}</p>
                      </div>
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="experience" className="space-y-3 px-6 pb-6">
                  <div className="rounded-lg border p-4">
                    <p className="text-sm font-medium">Senior Engineer · Vercel</p>
                    <p className="text-xs text-muted-foreground">2022 — Present</p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <p className="text-sm font-medium">Software Engineer · Stripe</p>
                    <p className="text-xs text-muted-foreground">2019 — 2022</p>
                  </div>
                </TabsContent>
                <TabsContent value="notes" className="px-6 pb-6">
                  <p className="text-sm text-muted-foreground">
                    Strong technical background, excellent communication. Considered top-tier for
                    the role.
                  </p>
                </TabsContent>
                <TabsContent value="files" className="px-6 pb-6">
                  <div className="flex items-center justify-between rounded-lg border p-3 text-sm">
                    <span>{c.name.replace(" ", "_")}_resume.pdf</span>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
