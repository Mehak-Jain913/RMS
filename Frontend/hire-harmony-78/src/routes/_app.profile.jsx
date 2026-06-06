import { createFileRoute } from "@tanstack/react-router";
import { Camera, Mail, MapPin, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile — Talently" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Your profile</h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal info and team visibility.
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-center gap-6 p-6">
          <div className="relative">
            <Avatar className="h-24 w-24 ring-4 ring-primary/10">
              <AvatarImage src="https://api.dicebear.com/7.x/initials/svg?seed=Avery%20Stone" />
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
            <button className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold">Avery Stone</h2>
            <p className="text-sm text-muted-foreground">Lead Recruiter · Acme Inc.</p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" />
                avery@acme.com
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                San Francisco, CA
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" />
                Joined Jan 2024
              </span>
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            <Badge variant="secondary">Admin</Badge>
            <Badge variant="secondary">Pro plan</Badge>
          </div>
        </CardContent>
      </Card>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Profile updated");
        }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Personal information</CardTitle>
            <CardDescription>Your details visible to teammates.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>First name</Label>
              <Input defaultValue="Avery" />
            </div>
            <div className="space-y-2">
              <Label>Last name</Label>
              <Input defaultValue="Stone" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="avery@acme.com" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input defaultValue="+1 (555) 010-2034" />
            </div>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input defaultValue="Lead Recruiter" />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input defaultValue="San Francisco, CA" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>Bio</Label>
              <Textarea
                rows={4}
                defaultValue="Tech recruiter with 7+ years building world-class engineering teams."
              />
            </div>
          </CardContent>
        </Card>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </div>
  );
}
