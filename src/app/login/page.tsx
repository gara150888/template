import { redirect } from "next/navigation";
import { Suspense } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSession } from "@/lib/auth";
import { LoginButtons } from "@/components/auth/login-buttons";
import { SignInForm } from "@/components/auth/sign-in-form";

const LoginPage = async () => {
  const session = await getSession();

  if (session) redirect("/home");

  return (
    <div className="flex items-center justify-center min-h-screen w-full">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
          <CardDescription>Using your preferred login method</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <Suspense fallback={<div className="h-[156px]" />}>
              <SignInForm />
            </Suspense>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <Suspense fallback={<div className="h-9" />}>
              <LoginButtons />
            </Suspense>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
