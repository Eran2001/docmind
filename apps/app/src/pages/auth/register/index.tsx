import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import { AuthHeading } from "@/components/shared/auth-heading";
import { PasswordInput } from "@/components/shared/password-input";

import { routes } from "@/config/routes";

import { useRegisterForm } from "./use-register";

const Register = () => {
  const { register, errors, handleSubmit, isCreating } = useRegisterForm();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <AuthHeading title="Create your account" description="Start with a free workspace. No credit card required." />
      <form onSubmit={handleSubmit} noValidate className="auth-form">
        <Input label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Input label="Work email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <PasswordInput
          id="register-password"
          label="Password"
          autoComplete="new-password"
          error={errors.password?.message}
          shown={showPassword}
          onToggle={() => setShowPassword((value) => !value)}
          {...register("password")}
        />
        {!errors.password && <span className="t-sub">At least 8 characters.</span>}
        <Button type="submit" variant="primary" size="lg" loading={isCreating}>
          Create account
        </Button>
      </form>
      <p className="auth-alt">
        Already have an account? <Link to={routes.login}>Sign in</Link>
      </p>
    </>
  );
};

export default Register;
