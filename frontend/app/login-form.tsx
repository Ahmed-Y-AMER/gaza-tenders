"use client";

import { useState, type ComponentProps, type SubmitEvent } from "react";
import { Eye, EyeOff, LoaderCircle, Lock, Mail, type LucideIcon } from "lucide-react";
import type messages from "@/messages/ar.json";
import styles from "./login.module.css";

type LoginFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  icon: LucideIcon;
  requiredMessage: string;
  invalidMessage?: string;
};

function LoginField({
  id,
  label,
  icon: Icon,
  requiredMessage,
  invalidMessage = requiredMessage,
  children,
  ...inputProps
}: LoginFieldProps) {
  const [error, setError] = useState("");

  function validate({ validity }: HTMLInputElement) {
    const message = validity.valueMissing ? requiredMessage : invalidMessage;
    setError(validity.valid ? "" : message);
  }

  return (
    <div>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.control}>
        <Icon size={20} aria-hidden="true" />
        <input
          {...inputProps}
          id={id}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onInvalid={(event) => validate(event.currentTarget)}
          onChange={(event) => {
            if (error) validate(event.currentTarget);
          }}
        />
        {children}
      </div>
      {error && (
        <p className={styles.error} id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function LoginForm({ labels }: { labels: typeof messages.login }) {
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "unavailable">("idle");
  const loading = status === "loading";
  const PasswordIcon = showPassword ? EyeOff : Eye;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.querySelector<HTMLInputElement>(":invalid")?.focus();
      return;
    }

    // Preview the pending state locally until authentication is available.
    setStatus("loading");
    window.setTimeout(() => setStatus("unavailable"), 800);
  }

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit}
      onChange={() => setStatus("idle")}
    >
      <LoginField
        id="email"
        type="email"
        dir="ltr"
        lang="en"
        autoComplete="username"
        pattern=".+@.+[.].+"
        placeholder={labels.emailPlaceholder}
        label={labels.email}
        icon={Mail}
        requiredMessage={labels.emailRequired}
        invalidMessage={labels.emailInvalid}
        disabled={loading}
      />
      <LoginField
        id="password"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        label={labels.password}
        icon={Lock}
        requiredMessage={labels.passwordRequired}
        disabled={loading}
      >
        <button
          type="button"
          className={styles.toggle}
          aria-label={showPassword ? labels.hidePassword : labels.showPassword}
          aria-controls="password"
          onClick={() => setShowPassword(!showPassword)}
          disabled={loading}
        >
          <PasswordIcon size={20} aria-hidden="true" />
        </button>
      </LoginField>
      <label className={styles.remember}>
        <input type="checkbox" disabled={loading} />
        {labels.rememberMe}
      </label>
      <button
        type="submit"
        className={styles.submit}
        disabled={loading}
        aria-busy={loading}
      >
        {loading && (
          <LoaderCircle className={styles.spinner} size={20} aria-hidden="true" />
        )}
        {loading ? labels.loading : labels.title}
      </button>
      <p className={styles.status} role="status">
        {status === "unavailable" && labels.unavailable}
      </p>
    </form>
  );
}
