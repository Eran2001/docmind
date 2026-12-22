import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button, Input } from "@cloudflare/kumo";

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
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <Input label="Full name" className="w-full" autoComplete="name" placeholder="Enter your full name" error={errors.name?.message} {...register("name")} />
        <Input
          label="Work email"
          type="email"
          className="w-full"
          autoComplete="email"
          placeholder="Enter your email address"
          error={errors.email?.message}
          {...register("email")}
        />
        <div className="grid gap-2">
          <label htmlFor="register-password" className="t-medium">
            Password
          </label>
          <PasswordInput
            id="register-password"
            label="Password"
            autoComplete="new-password"
            placeholder="Create a password"
            error={errors.password?.message}
            shown={showPassword}
            onToggle={() => setShowPassword((value) => !value)}
            {...register("password")}
          />
          {!errors.password && <span className="t-note">At least 8 characters.</span>}
        </div>
        <Button type="submit" variant="primary" size="lg" className="w-full justify-center" loading={isCreating}>
          Create account
        </Button>
      </form>
      <p className="t-sub text-center">
        Already have an account?{" "}
        <Link to={routes.login} className="t-link">
          Sign in
        </Link>
      </p>
    </>
  );
};

export default Register;
