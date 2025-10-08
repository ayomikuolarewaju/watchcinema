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
  [key: string]: string | undefined;
};

export async function Register(
  prevState: FormState | undefined,
  formdata: FormData
) {
  try {
    const name = formdata?.get("name")?.toString() || "";
    const email = formdata?.get("email")?.toString() || "";
    const password = formdata?.get("password")?.toString() || "";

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

export async function Logger(
  prevState: FormState,
  formdata: FormData
): Promise<FormState | undefined> {
  try {
    const email = formdata?.get("email")?.toString().trim() || "";
    const password = formdata?.get("password")?.toString().trim() || "";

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
    redirect("/");
  } catch (error) {
    console.log("Error logging in:", error);
  }
  return { error: {} };
}

export async function FindMovies() {
  const movies = await prisma.movieData.findMany();
  return movies;
}

export async function LogOut() {
  const cookieStore = await cookies();
  if (!cookieStore) {
    return;
  } else {
    cookieStore.set("user", " ", {
      maxAge: 0,
      path: "/",
    });

    return redirect("/");
  }
}

export async function AddList(id: string) {
  const data = await FindMovies();
  const movie = data.filter((m) => m.id === id);
  const cookieStore = await cookies();
  const cookieData = cookieStore.get("user")?.value;

  if (cookieData) {
    const user = JSON.parse(cookieData);
    const list = await prisma.myList.create({
      data: {
        userDataId: user?.id,
        movies: {
          create: [
            {
              title: movie[0]?.title,
              name: movie[0]?.name,
              year: movie[0]?.year,
              rating: movie[0]?.rating,
              duration: movie[0]?.duration,
              discover: movie[0]?.discover,
              trending: movie[0]?.trending,
              image_url: movie[0]?.image_url,
              director: movie[0]?.director,
              cast: movie[0]?.cast,
              language: movie[0]?.language,
              synopsis: movie[0]?.synopsis,
            },
          ],
        },
      },
    });
    !list ? "" : "successfully addlist";
  } else {
    console.log("No user cookie found");
  }
}

export async function getList() {
  const cookieStore = await cookies();
  const cookieData = cookieStore.get("user")?.value;
  if (cookieData) {
    const user = JSON.parse(cookieData);
    const list = await prisma.myList.findMany({
      where: {
        userDataId: user?.id,
      },
    });
    return list;
  }
}
