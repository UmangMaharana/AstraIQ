import type { PropsWithChildren } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface AuthCardProps extends PropsWithChildren {
  title: string;
  description: string;
}

function AuthCard({ children, description, title }: AuthCardProps) {
  return (
    <Card>
      <CardHeader className="gap-2 text-center">
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default AuthCard;
