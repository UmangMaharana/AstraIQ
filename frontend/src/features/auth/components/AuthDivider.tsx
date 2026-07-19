import { Separator } from "@/components/ui/separator";

function AuthDivider() {
  return (
    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      <Separator className="flex-1" />
      <span>OR</span>
      <Separator className="flex-1" />
    </div>
  );
}

export default AuthDivider;
