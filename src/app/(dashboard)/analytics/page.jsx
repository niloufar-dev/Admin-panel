"use client";

import AnalyticsPage from "@/features/analytics/component/AnalyticsPage";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

import { ShieldAlert, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

function AccessDenied() {
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-md rounded-2xl">
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          <div className="grid size-16 place-items-center rounded-2xl bg-destructive/10">
            <ShieldAlert className="size-8 text-destructive" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Access Restricted
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              You don't have permission to view this page.
              This section is only available to Admin users.
            </p>
          </div>

          <Button
            onClick={() => router.push("/overview")}
            className="w-full"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}


export default function Page() {
  const role = useDemoRoleStore(function (state) {
  return state.role;
});

  if (role !== "admin") {
    return <AccessDenied />
  }

  return <AnalyticsPage />;
}