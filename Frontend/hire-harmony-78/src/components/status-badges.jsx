import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const candidateMap = {
  new: "bg-info/15 text-info border-info/20",
  screening: "bg-warning/15 text-warning border-warning/30",
  interview: "bg-primary/15 text-primary border-primary/20",
  offer: "bg-chart-4/20 text-chart-4 border-chart-4/30",
  hired: "bg-success/15 text-success border-success/30",
  rejected: "bg-destructive/15 text-destructive border-destructive/30",
};

const jobMap = {
  open: "bg-success/15 text-success border-success/30",
  paused: "bg-warning/15 text-warning border-warning/30",
  closed: "bg-muted text-muted-foreground border-border",
  draft: "bg-info/15 text-info border-info/20",
};

export function CandidateStatusBadge({ status }) {
  return (
    <Badge variant="outline" className={cn("capitalize font-medium", candidateMap[status])}>
      {status}
    </Badge>
  );
}

export function JobStatusBadge({ status }) {
  return (
    <Badge variant="outline" className={cn("capitalize font-medium", jobMap[status])}>
      {status}
    </Badge>
  );
}
