import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const kpiTitles = ["Active Projects", "AI Analyses", "Reports", "Data Sources"] as const;

function KPICards() {
  return (
    <section aria-label="Key performance indicators" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiTitles.map((title) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <Skeleton aria-label={`${title} loading`} className="h-7 w-20" />
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

export default KPICards;
