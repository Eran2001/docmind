import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button, Input } from "@cloudflare/kumo";

import { AuthHeading } from "@/components/shared/auth-heading";
import { PasswordInput } from "@/components/shared/password-input";

import { routes } from "@/config/routes";

import { useSignIn } from "./use-sign-in";

const Login = () => {
  const { register, errors, handleSubmit, isSigningIn } = useSignIn();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <AuthHeading title="Welcome back" description="Sign in to ask your documents and check every answer." />
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <Input
          label="Email"
          type="email"
          className="w-full"
          autoComplete="email"
          placeholder="Enter your email address"
          error={errors.email?.message}
          {...register("email")}
        />
        <div className="grid gap-2">
          <label htmlFor="login-password" className="t-medium">
            Password
          </label>
          <PasswordInput
            id="login-password"
            label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            error={errors.password?.message}
            shown={showPassword}
            onToggle={() => setShowPassword((value) => !value)}
            {...register("password")}
          />
        </div>
        <Button type="submit" variant="primary" size="lg" className="w-full justify-center" loading={isSigningIn}>
          Sign in
        </Button>
      </form>
      <p className="t-sub text-center">
        New to DocMind?{" "}
        <Link to={routes.register} className="t-link">
          Create an account
        </Link>{" "}
        or{" "}
        <Link to={routes.demo} className="t-link">
          try the demo
        </Link>
      </p>
    </>
  );
};

export default Login;
