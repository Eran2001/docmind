import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button, LinkButton } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import { AuthHeading } from "@/components/shared/auth-heading";
import { PasswordInput } from "@/components/shared/password-input";

import { routes } from "@/config/routes";

import { useSignIn } from "./use-sign-in";

const Login = () => {
  const { register, errors, handleSubmit, isSigningIn } = useSignIn();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <AuthHeading title="Welcome back" />
      <div className="auth-demo">
        <LinkButton variant="primary" size="lg" href={routes.demo}>
          Try the demo
        </LinkButton>
        <p className="t-sub">No sign-up, no card.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="auth-form auth-form-split">
        <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <PasswordInput
          id="login-password"
          label="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          shown={showPassword}
          onToggle={() => setShowPassword((value) => !value)}
          {...register("password")}
        />
        <Button type="submit" variant="secondary" size="lg" loading={isSigningIn}>
          Sign in
        </Button>
      </form>
      <p className="auth-alt">
        New here? <Link to={routes.register}>Create an account</Link>
      </p>
    </>
  );
};

export default Login;
