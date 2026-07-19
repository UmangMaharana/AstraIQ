import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function AnalyticsOverview() {
  return (
    <section aria-labelledby="analytics-overview-heading">
      <Card>
        <CardHeader>
          <CardTitle id="analytics-overview-heading">Analytics Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton aria-label="Analytics overview loading" className="h-72 w-full rounded-lg" />
        </CardContent>
      </Card>
    </section>
  );
}

export default AnalyticsOverview;
