import { Card, CardContent } from "@/components/ui/card";

function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-semibold tracking-[-0.03em]">Analytics</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Explore the analytical workspace for your organization.
        </p>
      </div>
      <Card>
        <CardContent className="py-10 text-sm text-muted-foreground">
          This module is under development.
        </CardContent>
      </Card>
    </div>
  );
}

export default AnalyticsPage;
