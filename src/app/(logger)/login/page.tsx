"use client";
import { useActionState, useState } from "react";
import { Logger } from "@/app/(app)/api/action";
import { FormState } from "@/app/(app)/api/action";
import { SubErrors } from "@/app/(app)/api/action";

export default function LoginPage() {
  const initialState = {
    error: {},
  };
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    Logger,
    initialState
  );

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form
        action={formAction}
        className="bg-white p-8 rounded-lg shadow-md space-y-4"
      >
        <h1 className="text-2xl font-bold">Login</h1>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 w-full"
        />
        {state?.error.email && (
          <p className="text-red-500 text-sm ">{state.error.email}</p>
        )}
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          name="password"
        />
        {state?.error.password && (
          <p className="text-red-500 text-sm mt-1">{state.error.password}</p>
        )}
        <button
          type="submit"
          className="bg-red-800 text-white p-2 rounded w-full cursor-pointer"
        >
          {isPending ? "Signing in..." : "Sign In"}
        </button>

        <div>
          <p>
            if not register click{" "}
            <a href="/register" className="underline">
              Here
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
