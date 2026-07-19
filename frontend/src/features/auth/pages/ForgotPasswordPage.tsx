import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";
import AuthCard from "@/features/auth/components/AuthCard";
import AuthLayout from "@/features/auth/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

function ForgotPasswordPage() {
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
  });

  return (
    <AuthLayout>
      <AuthCard description="Enter your email and we will send a reset link." title="Reset your password">
        <form className="space-y-5" noValidate onSubmit={form.handleSubmit(() => undefined)}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              aria-invalid={Boolean(form.formState.errors.email)}
              autoComplete="email"
              id="email"
              type="email"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive" role="alert">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>
          <Button className="w-full" type="submit">Send Reset Link</Button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link className="text-muted-foreground hover:text-foreground" to="/sign-in">Back to Sign In</Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default ForgotPasswordPage;
