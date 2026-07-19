import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";
import AuthCard from "@/features/auth/components/AuthCard";
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthLayout from "@/features/auth/components/AuthLayout";
import SocialLoginButtons from "@/features/auth/components/SocialLoginButtons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const signUpSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required."),
    email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof signUpSchema>;

function SignUpPage() {
  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
  });

  return (
    <AuthLayout>
      <AuthCard description="Create your AstraIQ workspace account." title="Create an account">
        <form className="space-y-5" noValidate onSubmit={form.handleSubmit(() => undefined)}>
          <div className="space-y-2">
            <Label htmlFor="full-name">Full Name</Label>
            <Input
              aria-invalid={Boolean(form.formState.errors.fullName)}
              autoComplete="name"
              id="full-name"
              {...form.register("fullName")}
            />
            {form.formState.errors.fullName && (
              <p className="text-sm text-destructive" role="alert">
                {form.formState.errors.fullName.message}
              </p>
            )}
          </div>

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
            <Label htmlFor="password">Password</Label>
            <Input
              aria-invalid={Boolean(form.formState.errors.password)}
              autoComplete="new-password"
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

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input
              aria-invalid={Boolean(form.formState.errors.confirmPassword)}
              autoComplete="new-password"
              id="confirm-password"
              type="password"
              {...form.register("confirmPassword")}
            />
            {form.formState.errors.confirmPassword && (
              <p className="text-sm text-destructive" role="alert">
                {form.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button className="w-full" type="submit">Create Account</Button>
          <AuthDivider />
          <SocialLoginButtons />
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link className="font-medium text-foreground hover:underline" to="/sign-in">Sign In</Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default SignUpPage;
