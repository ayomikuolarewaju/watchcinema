"use server";
import { redirect } from "next/navigation";
import prisma from "../../../../prisma/data";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export type FormState = {
  error: SubErrors;
};
export type SubErrors = {
  name?: string;
  password?: string;
  email?: string;
};

export async function Register(prevState: FormState, formdata: FormData) {
  try {
    const name = formdata?.get("name");
    const email = formdata?.get("email");
    const password = formdata?.get("password");

    console.log(name, email, password);

    const error: SubErrors = {};

    if (!name) {
      error.name = "name is required";
    }
    if (!email) {
      error.email = "Email is required";
    }
    if (!password) {
      error.password = "Password is required";
    }
    if (Object.keys(error).length > 0) {
      return { error };
    }
    const res = await prisma.userData.create({
      data: {
        name: name,
        email: email,
        password: password,
      },
    });
    if (res) {
      console.log("Registration successful");
    }
  } catch (error) {
    console.log("Error logging in:", error);
  }
  return redirect("../../login");
}

export async function Logger(prevState: FormState, formdata: FormData) {
  try {
    const email = formdata?.get("email");
    const password = formdata?.get("password");

    console.log(email, password);

    const error: SubErrors = {};

    if (!email) {
      error.email = "Email is required";
    }
    if (!password) {
      error.password = "Password is required";
    }
    if (Object.keys(error).length > 0) {
      return { error };
    }
    const res = await prisma.userData.findFirst({
      where: {
        email: email,
        password: password,
      },
    });
    if (res) {
      console.log("Login successful");
      const cookieStore = await cookies();
      cookieStore.set(
        "user",
        JSON.stringify({ id: res.id, email: res.email, name: res.name })
      );
    } else {
      console.log("Login unsuccessful");
      return;
    }
  } catch (error) {
    console.log("Error logging in:", error);
  }
  return redirect("/");
}

export async function FindMovies() {
  const movies = await prisma.movieData.findMany();
  return movies;
}

export async function LogOut() {
  const cookieStore = await cookies();
  if(!cookieStore){
    return;
  }else{
  cookieStore.set("user", " ", {
    maxAge: 0,
    path: "/",
  });

  return redirect("/");
}
}
