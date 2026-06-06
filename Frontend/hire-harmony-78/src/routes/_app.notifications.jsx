import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, CheckCheck, Info, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useNotifications, useMarkNotificationRead } from "@/hooks/apiHooks";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Talently" }] }),
  component: NotificationsPage,
});

const iconMap = { info: Info, success: CheckCircle2, warning: AlertTriangle, error: XCircle };
const toneMap = {
  info: "bg-info/15 text-info",
  success: "bg-success/15 text-success",
  warning: "bg-warning/20 text-warning",
  error: "bg-destructive/15 text-destructive",
};

function NotificationsPage() {
  const { data: items = [], isLoading } = useNotifications();
  const markReadMutation = useMarkNotificationRead();
  const unread = items.filter((i) => !i.read);

  const markAll = () => {
    unread.forEach((item) => {
      markReadMutation.mutate(item.id);
    });
    toast.success("All notifications marked as read");
  };

  const Row = ({ n }) => {
    const Icon = iconMap[n.type];
    return (
      <div
        onClick={() => {
          if (!n.read) {
            markReadMutation.mutate(n.id);
          }
        }}
        className={cn(
          "flex items-start gap-4 rounded-lg border p-4 transition cursor-pointer hover:border-primary/30",
          !n.read && "bg-accent/40",
        )}
      >
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
            toneMap[n.type],
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium">{n.title}</p>
            {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
          </div>
          <p className="text-sm text-muted-foreground">{n.message}</p>
          <p className="mt-1 text-xs text-muted-foreground">{n.time}</p>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            {unread.length} unread of {items.length} total
          </p>
        </div>
        <Button variant="outline" onClick={markAll}>
          <CheckCheck className="h-4 w-4" /> Mark all read
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">
                Unread{" "}
                {unread.length > 0 && (
                  <span className="ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                    {unread.length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-4 space-y-2">
              {items.map((n) => (
                <Row key={n.id} n={n} />
              ))}
            </TabsContent>
            <TabsContent value="unread" className="mt-4 space-y-2">
              {unread.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  <Bell className="mx-auto mb-2 h-6 w-6" />
                  You're all caught up!
                </div>
              ) : (
                unread.map((n) => <Row key={n.id} n={n} />)
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
