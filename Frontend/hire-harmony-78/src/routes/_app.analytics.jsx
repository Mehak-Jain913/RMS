import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  TrendingUp,
  Users,
  Target,
  Timer,
  Sparkles,
  CheckCircle2,
  Download,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { hiringTrend } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/analytics")({
  head: () => ({ meta: [{ title: "Analytics — Talently" }] }),
  component: AnalyticsPage,
});

const funnel = [
  { name: "Applied", value: 1240, color: "var(--chart-1)" },
  { name: "Screened", value: 720, color: "var(--chart-2)" },
  { name: "Phone", value: 420, color: "var(--chart-3)" },
  { name: "On-site", value: 196, color: "var(--chart-4)" },
  { name: "Offer", value: 96, color: "var(--chart-5)" },
  { name: "Hired", value: 64, color: "var(--success)" },
];

const sources = [
  { name: "LinkedIn", value: 42, color: "var(--chart-1)" },
  { name: "Referral", value: 23, color: "var(--chart-2)" },
  { name: "Company Site", value: 15, color: "var(--chart-3)" },
  { name: "Indeed", value: 12, color: "var(--chart-4)" },
  { name: "GitHub", value: 8, color: "var(--chart-5)" },
];

const recruiters = [
  { name: "Alex Kim", avatar: "AK", hires: 24, interviews: 78, offers: 31, accept: 92 },
  { name: "Mia Chen", avatar: "MC", hires: 21, interviews: 64, offers: 27, accept: 88 },
  { name: "Jordan Patel", avatar: "JP", hires: 18, interviews: 71, offers: 24, accept: 81 },
  { name: "Sam Rivera", avatar: "SR", hires: 16, interviews: 52, offers: 19, accept: 79 },
  { name: "Casey Brooks", avatar: "CB", hires: 13, interviews: 48, offers: 17, accept: 86 },
];

const aiAccuracy = [
  { month: "Jan", accuracy: 78, baseline: 64 },
  { month: "Feb", accuracy: 81, baseline: 64 },
  { month: "Mar", accuracy: 84, baseline: 64 },
  { month: "Apr", accuracy: 86, baseline: 64 },
  { month: "May", accuracy: 89, baseline: 64 },
  { month: "Jun", accuracy: 91, baseline: 64 },
  { month: "Jul", accuracy: 93, baseline: 64 },
  { month: "Aug", accuracy: 94, baseline: 64 },
];

const offerAccept = [
  { dept: "Eng", accepted: 38, declined: 4 },
  { dept: "Design", accepted: 14, declined: 2 },
  { dept: "Product", accepted: 18, declined: 3 },
  { dept: "Data", accepted: 11, declined: 1 },
  { dept: "Sales", accepted: 22, declined: 5 },
  { dept: "Marketing", accepted: 9, declined: 2 },
];

const skillRadar = [
  { skill: "React", demand: 95, supply: 70 },
  { skill: "Python", demand: 88, supply: 82 },
  { skill: "AWS", demand: 80, supply: 60 },
  { skill: "ML", demand: 92, supply: 48 },
  { skill: "TypeScript", demand: 85, supply: 75 },
  { skill: "Figma", demand: 60, supply: 70 },
];

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  fontSize: 12,
  boxShadow: "0 8px 24px -8px color-mix(in oklab, var(--foreground) 20%, transparent)",
};

function FunnelBars() {
  const max = funnel[0].value;
  return (
    <div className="space-y-3">
      {funnel.map((s, i) => {
        const pct = (s.value / max) * 100;
        const prev = i === 0 ? s.value : funnel[i - 1].value;
        const conv = Math.round((s.value / prev) * 100);
        return (
          <div key={s.name} className="group">
            <div className="mb-1 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-medium">{s.name}</span>
                {i > 0 && (
                  <Badge variant="secondary" className="h-5 px-1.5 text-[10px] font-normal">
                    {conv}% conv
                  </Badge>
                )}
              </div>
              <span className="tabular-nums font-semibold">{s.value.toLocaleString()}</span>
            </div>
            <div className="relative h-9 overflow-hidden rounded-md bg-muted/40">
              <div
                className="h-full rounded-md transition-all duration-700 ease-out group-hover:brightness-110"
                style={{
                  width: `${pct}%`,
                  background: `linear-gradient(90deg, ${s.color} 0%, color-mix(in oklab, ${s.color} 70%, transparent) 100%)`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AnalyticsPage() {
  const [range, setRange] = useState("30d");
  const [trendMode, setTrendMode] = useState("hired");

  const aiCurrent = aiAccuracy[aiAccuracy.length - 1].accuracy;
  const totalAccepted = useMemo(() => offerAccept.reduce((a, b) => a + b.accepted, 0), []);
  const totalDeclined = useMemo(() => offerAccept.reduce((a, b) => a + b.declined, 0), []);
  const acceptRate = Math.round((totalAccepted / (totalAccepted + totalDeclined)) * 100);

  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-6">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="mb-2 gap-1 font-normal">
              <Sparkles className="h-3 w-3" /> Executive overview
            </Badge>
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Hiring Analytics
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Real-time pipeline health, recruiter performance and AI screening intelligence.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={range} onValueChange={setRange}>
              <SelectTrigger className="h-9 w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last quarter</SelectItem>
                <SelectItem value="ytd">Year to date</SelectItem>
              </SelectContent>
            </Select>
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Time to hire"
          value="18d"
          delta={-8}
          icon={<Timer className="h-5 w-5" />}
          accent="success"
        />
        <StatCard
          label="Offer acceptance"
          value={`${acceptRate}%`}
          delta={5}
          icon={<Target className="h-5 w-5" />}
          accent="primary"
        />
        <StatCard
          label="Qualified rate"
          value="42%"
          delta={3}
          icon={<Users className="h-5 w-5" />}
          accent="info"
        />
        <StatCard
          label="Cost per hire"
          value="$4.2k"
          delta={-12}
          icon={<TrendingUp className="h-5 w-5" />}
          accent="warning"
        />
      </div>

      {/* Row 1: Funnel + Trends */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Hiring funnel</CardTitle>
                <CardDescription>Stage conversion this quarter</CardDescription>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
                5.2% end-to-end
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <FunnelBars />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle>Monthly hiring trends</CardTitle>
                <CardDescription>Applications vs successful hires</CardDescription>
              </div>
              <Tabs value={trendMode} onValueChange={(v) => setTrendMode(v)}>
                <TabsList className="h-8">
                  <TabsTrigger value="hired" className="text-xs">
                    Hired
                  </TabsTrigger>
                  <TabsTrigger value="applied" className="text-xs">
                    Applied
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer>
              <AreaChart data={hiringTrend} margin={{ left: -10, right: 12, top: 8 }}>
                <defs>
                  <linearGradient id="gradHired" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradApplied" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey={trendMode}
                  stroke={trendMode === "hired" ? "var(--chart-3)" : "var(--chart-1)"}
                  strokeWidth={2.5}
                  fill={trendMode === "hired" ? "url(#gradHired)" : "url(#gradApplied)"}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Sources + AI Accuracy */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Candidate sources</CardTitle>
            <CardDescription>Where top talent comes from</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={sources}
                  innerRadius={55}
                  outerRadius={88}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="var(--background)"
                  strokeWidth={2}
                >
                  {sources.map((s) => (
                    <Cell key={s.name} fill={s.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" /> AI screening accuracy
                </CardTitle>
                <CardDescription>Model precision vs human baseline</CardDescription>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl font-semibold tabular-nums text-primary">
                  {aiCurrent}%
                </div>
                <div className="flex items-center justify-end gap-1 text-xs text-success">
                  <ArrowUpRight className="h-3 w-3" /> +16% vs baseline
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer>
              <AreaChart data={aiAccuracy} margin={{ left: -10, right: 12, top: 8 }}>
                <defs>
                  <linearGradient id="gradAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} domain={[50, 100]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="baseline"
                  stroke="var(--muted-foreground)"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  fill="transparent"
                />
                <Area
                  type="monotone"
                  dataKey="accuracy"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  fill="url(#gradAi)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Recruiter performance + Offer acceptance */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recruiter performance</CardTitle>
            <CardDescription>Leaderboard ranked by hires this quarter</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recruiters.map((r, i) => {
              const max = recruiters[0].hires;
              const pct = (r.hires / max) * 100;
              return (
                <div
                  key={r.name}
                  className="rounded-lg border bg-card p-3 transition-colors hover:bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
                        i === 0
                          ? "bg-warning/20 text-warning"
                          : i === 1
                            ? "bg-muted text-foreground"
                            : i === 2
                              ? "bg-chart-4/20 text-chart-4"
                              : "bg-muted/50 text-muted-foreground",
                      )}
                    >
                      {i + 1}
                    </div>
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${r.name}`}
                      />
                      <AvatarFallback>{r.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-medium">{r.name}</p>
                        <p className="text-sm font-semibold tabular-nums">{r.hires} hires</p>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{r.interviews} interviews</span>
                        <span>·</span>
                        <span>{r.offers} offers</span>
                        <span>·</span>
                        <span className="text-success">{r.accept}% accept</span>
                      </div>
                    </div>
                  </div>
                  <Progress value={pct} className="mt-2.5 h-1" />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Offer acceptance</CardTitle>
                <CardDescription>By department</CardDescription>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl font-semibold tabular-nums text-success">
                  {acceptRate}%
                </div>
                <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  <CheckCircle2 className="h-3 w-3" /> {totalAccepted}/
                  {totalAccepted + totalDeclined}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer>
              <BarChart
                data={offerAccept}
                margin={{ left: -10, right: 8, top: 8 }}
                barCategoryGap="25%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="dept" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip cursor={{ fill: "var(--accent)" }} contentStyle={tooltipStyle} />
                <Bar dataKey="accepted" stackId="a" fill="var(--success)" radius={[0, 0, 0, 0]} />
                <Bar
                  dataKey="declined"
                  stackId="a"
                  fill="var(--destructive)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Skill demand radar */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Skill demand vs supply</CardTitle>
              <CardDescription>Where the market is tight</CardDescription>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--chart-1)]" /> Demand
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--chart-3)]" /> Supply
              </span>
              <Badge
                variant="outline"
                className="gap-1 border-destructive/30 bg-destructive/10 text-destructive"
              >
                <ArrowDownRight className="h-3 w-3" /> ML gap
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer>
            <RadarChart data={skillRadar} outerRadius="78%">
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis
                dataKey="skill"
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <PolarRadiusAxis
                stroke="var(--border)"
                tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                angle={30}
              />
              <Radar
                name="Demand"
                dataKey="demand"
                stroke="var(--chart-1)"
                fill="var(--chart-1)"
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="Supply"
                dataKey="supply"
                stroke="var(--chart-3)"
                fill="var(--chart-3)"
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
