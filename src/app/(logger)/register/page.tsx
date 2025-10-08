"use client";
import { useActionState } from "react";
import { Register } from "@/app/(app)/api/action";
import { FormState } from "@/app/(app)/api/action";
import { SubErrors } from "@/app/(app)/api/action";

export default function RegistrationPage() {
  const initialState = {
    error: {},
  };
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    Register,
    initialState
  );

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form
        action={formAction}
        className="bg-white p-8 rounded-lg shadow-md space-y-4"
      >
        <h1 className="text-2xl font-bold">Registration</h1>
        <input
          type="name"
          name="name"
          placeholder="Name"
          className="border p-2 w-full"
        />
        {state?.error.name && (
          <p className="text-red-500 text-sm ">{state.error.name}</p>
        )}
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
          Sign Up
        </button>
        <div>
          <p>
            if register click{" "}
            <a href="/login" className="underline">
              Here
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
