import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";
import AuthCard from "@/features/auth/components/AuthCard";
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthLayout from "@/features/auth/components/AuthLayout";
import SocialLoginButtons from "@/features/auth/components/SocialLoginButtons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const signInSchema = z.object({
  email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

type SignInValues = z.infer<typeof signInSchema>;

function SignInPage() {
  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    mode: "onTouched",
  });

  return (
    <AuthLayout>
      <AuthCard description="Sign in to continue to your workspace." title="Welcome back">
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

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="password">Password</Label>
              <Link className="text-sm text-muted-foreground hover:text-foreground" to="/forgot-password">
                Forgot password?
              </Link>
            </div>
            <Input
              aria-invalid={Boolean(form.formState.errors.password)}
              autoComplete="current-password"
              id="password"
              type="password"
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <p className="text-sm text-destructive" role="alert">
                {form.formState.errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Checkbox id="remember-me" />
            <Label className="text-sm font-normal" htmlFor="remember-me">Remember me</Label>
          </div>

          <Button className="w-full" type="submit">Sign In</Button>
          <AuthDivider />
          <SocialLoginButtons />
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link className="font-medium text-foreground hover:underline" to="/sign-up">Sign Up</Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default SignInPage;
