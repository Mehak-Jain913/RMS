import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  Sparkles,
  FileText,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  ArrowUpDown,
  MoreHorizontal,
  Star,
  CheckCircle2,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CandidateStatusBadge } from "@/components/status-badges";
import { useCandidates } from "@/hooks/apiHooks";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/candidates/")({
  head: () => ({ meta: [{ title: "Candidates — Talently" }] }),
  component: CandidatesPage,
});

const PAGE_SIZE = 8;

function scoreColor(v) {
  if (v >= 85) return "text-success";
  if (v >= 70) return "text-primary";
  if (v >= 55) return "text-warning";
  return "text-muted-foreground";
}

function ScorePill({ value, icon, label }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-md bg-muted/60",
          scoreColor(value),
        )}
      >
        {icon}
      </div>
      <div className="leading-tight">
        <div className={cn("text-sm font-semibold tabular-nums", scoreColor(value))}>{value}</div>
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function ScoreRing({ value, label }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative h-16 w-16">
        <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
          <circle cx="32" cy="32" r={r} className="fill-none stroke-muted" strokeWidth="6" />
          <circle
            cx="32"
            cy="32"
            r={r}
            className={cn("fill-none transition-all", scoreColor(value))}
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={off}
          />
        </svg>
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center text-sm font-semibold tabular-nums",
            scoreColor(value),
          )}
        >
          {value}
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

function CandidatesPage() {
  const { data: candidatesList = [], isLoading } = useCandidates();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [location, setLocation] = useState("all");
  const [source, setSource] = useState("all");
  const [sortKey, setSortKey] = useState("aiScore");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const [active, setActive] = useState(null);

  // Derive resume + AI scores deterministically from existing data
  const enriched = useMemo(
    () =>
      candidatesList.map((c, i) => ({
        ...c,
        resumeScore: Math.min(99, 60 + ((c.matchScore + i * 7) % 40)),
        aiScore: Math.min(99, Math.round(c.matchScore * 0.6 + ((i * 11) % 40) + 20)),
      })),
    [candidatesList],
  );

  const locations = useMemo(() => Array.from(new Set(enriched.map((c) => c.location))), [enriched]);
  const sources = useMemo(() => Array.from(new Set(enriched.map((c) => c.source))), [enriched]);

  const filtered = useMemo(() => {
    const out = enriched.filter((c) => {
      const ql = q.toLowerCase();
      const mq =
        !q ||
        c.name.toLowerCase().includes(ql) ||
        c.role.toLowerCase().includes(ql) ||
        c.skills.some((s) => s.toLowerCase().includes(ql));
      const ms = status === "all" || c.status === status;
      const ml = location === "all" || c.location === location;
      const msrc = source === "all" || c.source === source;
      return mq && ms && ml && msrc;
    });
    const dir = sortDir === "asc" ? 1 : -1;
    out.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
    return out;
  }, [enriched, q, status, location, source, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function toggleSort(k) {
    if (sortKey === k) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(k);
      setSortDir("desc");
    }
  }

  function toggleRow(id) {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  }
  const allOnPage = pageRows.every((r) => selected.has(r.id)) && pageRows.length > 0;
  function toggleAll() {
    const next = new Set(selected);
    if (allOnPage) pageRows.forEach((r) => next.delete(r.id));
    else pageRows.forEach((r) => next.add(r.id));
    setSelected(next);
  }

  const stats = useMemo(
    () => ({
      total: enriched.length,
      interviewing: enriched.filter((c) => c.status === "interview").length,
      offers: enriched.filter((c) => c.status === "offer").length,
      hired: enriched.filter((c) => c.status === "hired").length,
      avgAi: enriched.length ? Math.round(enriched.reduce((a, c) => a + c.aiScore, 0) / enriched.length) : 0,
    }),
    [enriched],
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
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Candidates</h1>
          <p className="text-sm text-muted-foreground">
            AI-ranked talent pool · {filtered.length} of {enriched.length} candidates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" /> Add candidate
          </Button>
        </div>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { l: "Total", v: stats.total },
          { l: "Interviewing", v: stats.interviewing },
          { l: "Offers", v: stats.offers },
          { l: "Hired", v: stats.hired },
          { l: "Avg AI score", v: stats.avgAi },
        ].map((s) => (
          <Card key={s.l} className="border-border/60">
            <CardContent className="p-4">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{s.v}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table card */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/20 p-3">
            <div className="relative min-w-[220px] flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search name, role, skill…"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                className="h-9 pl-9"
              />
            </div>
            <Select
              value={status}
              onValueChange={(v) => {
                setStatus(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="h-9 w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="screening">Screening</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="offer">Offer</SelectItem>
                <SelectItem value="hired">Hired</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={location}
              onValueChange={(v) => {
                setLocation(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="h-9 w-[170px]">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All locations</SelectItem>
                {locations.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={source}
              onValueChange={(v) => {
                setSource(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="h-9 w-[140px]">
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All sources</SelectItem>
                {sources.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="h-9">
              <Filter className="h-4 w-4" /> More
            </Button>
            {selected.size > 0 && (
              <div className="ml-auto flex items-center gap-2 rounded-md border bg-background px-3 py-1.5 text-xs">
                <span className="font-medium">{selected.size} selected</span>
                <Separator orientation="vertical" className="h-4" />
                <Button variant="ghost" size="sm" className="h-7">
                  Move stage
                </Button>
                <Button variant="ghost" size="sm" className="h-7">
                  Email
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-destructive"
                  onClick={() => setSelected(new Set())}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/10 hover:bg-muted/10">
                  <TableHead className="w-10 pl-4">
                    <Checkbox
                      checked={allOnPage}
                      onCheckedChange={toggleAll}
                      aria-label="Select page"
                    />
                  </TableHead>
                  <TableHead>
                    <button
                      onClick={() => toggleSort("name")}
                      className="inline-flex items-center gap-1 hover:text-foreground"
                    >
                      Candidate <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    <button
                      onClick={() => toggleSort("aiScore")}
                      className="inline-flex items-center gap-1 hover:text-foreground"
                    >
                      <Sparkles className="h-3 w-3" /> AI rank
                    </button>
                  </TableHead>
                  <TableHead>
                    <button
                      onClick={() => toggleSort("resumeScore")}
                      className="inline-flex items-center gap-1 hover:text-foreground"
                    >
                      <FileText className="h-3 w-3" /> Resume
                    </button>
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">Source</TableHead>
                  <TableHead className="hidden lg:table-cell">
                    <button
                      onClick={() => toggleSort("appliedAt")}
                      className="inline-flex items-center gap-1 hover:text-foreground"
                    >
                      Applied <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageRows.map((c) => (
                  <TableRow
                    key={c.id}
                    className="group cursor-pointer"
                    onClick={() => setActive(c)}
                  >
                    <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selected.has(c.id)}
                        onCheckedChange={() => toggleRow(c.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 ring-2 ring-background">
                          <AvatarImage src={c.avatar} />
                          <AvatarFallback>{c.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{c.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{c.location}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{c.role}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.experience} yrs · {c.salary}
                      </p>
                    </TableCell>
                    <TableCell>
                      <CandidateStatusBadge status={c.status} />
                    </TableCell>
                    <TableCell>
                      <ScorePill
                        value={c.aiScore}
                        icon={<Sparkles className="h-3.5 w-3.5" />}
                        label="AI"
                      />
                    </TableCell>
                    <TableCell>
                      <ScorePill
                        value={c.resumeScore}
                        icon={<FileText className="h-3.5 w-3.5" />}
                        label="CV"
                      />
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="secondary" className="font-normal">
                        {c.source}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                      {new Date(c.appliedAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {pageRows.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="py-12 text-center text-sm text-muted-foreground"
                    >
                      No candidates match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/10 px-4 py-3">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">{(safePage - 1) * PAGE_SIZE + 1}</span>–
              <span className="font-medium text-foreground">
                {Math.min(safePage * PAGE_SIZE, filtered.length)}
              </span>{" "}
              of <span className="font-medium text-foreground">{filtered.length}</span>
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                className="h-8"
                disabled={safePage === 1}
                onClick={() => setPage(safePage - 1)}
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </Button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <Button
                  key={i}
                  variant={safePage === i + 1 ? "default" : "ghost"}
                  size="sm"
                  className="h-8 w-8 p-0 tabular-nums"
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="h-8"
                disabled={safePage === totalPages}
                onClick={() => setPage(safePage + 1)}
              >
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Drawer */}
      <Sheet open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <SheetContent className="w-full p-0 sm:max-w-xl">
          {active && (
            <ScrollArea className="h-full">
              <div className="relative h-28 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent" />
              <div className="px-6 pb-6 -mt-12">
                <div className="flex items-end justify-between gap-3">
                  <Avatar className="h-20 w-20 ring-4 ring-background">
                    <AvatarImage src={active.avatar} />
                    <AvatarFallback className="text-lg">{active.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Star className="h-4 w-4" /> Shortlist
                    </Button>
                    <Button size="sm">
                      <CheckCircle2 className="h-4 w-4" /> Advance
                    </Button>
                  </div>
                </div>

                <SheetHeader className="mt-4 space-y-1 text-left">
                  <SheetTitle className="text-2xl">{active.name}</SheetTitle>
                  <SheetDescription className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {active.role}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {active.location}
                    </span>
                    <CandidateStatusBadge status={active.status} />
                  </SheetDescription>
                </SheetHeader>

                {/* Score rings */}
                <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border bg-muted/20 p-4">
                  <ScoreRing value={active.aiScore} label="AI rank" />
                  <ScoreRing value={active.resumeScore} label="Resume" />
                  <ScoreRing value={active.matchScore} label="Job match" />
                </div>

                {/* Contact */}
                <div className="mt-6 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />{" "}
                    <span className="text-foreground">{active.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />{" "}
                    <span className="text-foreground">{active.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-foreground">
                      Applied {new Date(active.appliedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <Tabs defaultValue="overview" className="mt-6">
                  <TabsList className="w-full justify-start">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="skills">Skills</TabsTrigger>
                    <TabsTrigger value="ai">AI insights</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4 pt-4">
                    <div>
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Summary
                      </h4>
                      <p className="text-sm leading-relaxed">{active.summary}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-lg border p-3">
                        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Experience
                        </p>
                        <p className="mt-0.5 font-medium">{active.experience} years</p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Expected salary
                        </p>
                        <p className="mt-0.5 font-medium">{active.salary}</p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Source
                        </p>
                        <p className="mt-0.5 font-medium">{active.source}</p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Location
                        </p>
                        <p className="mt-0.5 font-medium">{active.location}</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="skills" className="pt-4">
                    <div className="flex flex-wrap gap-2">
                      {active.skills.map((s) => (
                        <Badge key={s} variant="secondary" className="font-normal">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="ai" className="space-y-3 pt-4">
                    <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                        <Sparkles className="h-4 w-4" /> AI assessment
                      </div>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        Strong match for {active.role}. Skill alignment is{" "}
                        <span className="font-semibold">{active.matchScore}%</span> with the job
                        spec. Resume signals{" "}
                        <span className="font-semibold">{active.resumeScore}/100</span> on clarity,
                        impact and seniority. Recommended next step: technical screen.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Strengths
                      </p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success" /> Proven scale experience
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success" /> Modern stack alignment
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success" /> Cross-functional
                          delivery
                        </li>
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="mt-6 flex gap-2">
                  <Button asChild className="flex-1" variant="outline">
                    <Link to="/candidates/$id" params={{ id: active.id }}>
                      Open full profile
                    </Link>
                  </Button>
                  <Button className="flex-1">Schedule interview</Button>
                </div>
              </div>
            </ScrollArea>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
