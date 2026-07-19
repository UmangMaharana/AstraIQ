import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const activityRows = ["first", "second", "third", "fourth", "fifth"] as const;

function RecentActivity() {
  return (
    <section aria-labelledby="recent-activity-heading">
      <Card>
        <CardHeader>
          <CardTitle id="recent-activity-heading">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {activityRows.map((row) => (
            <Skeleton aria-label="Recent activity loading" className="h-12 w-full rounded-lg" key={row} />
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

export default RecentActivity;
