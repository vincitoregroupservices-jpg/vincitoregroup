"use client";
import { useActionState } from "react";
import { loginAction } from "../actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, {});

  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 shadow-xl flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-black-1">Sign in</h1>
      {state?.error && (
        <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-black-2">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="rounded-lg border border-gold-light bg-gold-lighter/40 px-3 py-2 outline-none focus:border-gold-dark focus:ring-2 focus:ring-gold/40"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-black-2">Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="rounded-lg border border-gold-light bg-gold-lighter/40 px-3 py-2 outline-none focus:border-gold-dark focus:ring-2 focus:ring-gold/40"
        />
      </label>
      <button
        disabled={pending}
        className="mt-2 rounded-lg bg-gold-dark py-2.5 font-medium text-white hover:bg-gold-darker disabled:opacity-60 cursor-pointer"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
