"use server";
import { redirect } from "next/navigation";
import prisma from "../../../../prisma/data";
import { cookies } from "next/headers";

// export async function Logger(FormState, formdata) {
//   try {
//     const email = formdata?.get("email");
//     const password = formdata?.get("password");

//     const error = {};

//     if (!email) {
//       error.email = "Email is required";
//     }
//     if (!password) {
//       error.password = "Password is required";
//     }
//     if (Object.keys(error).length > 0) {
//       return { error };
//     }
//     const res = await prisma.userData.findFirst({
//       where: {
//         email: email,
//         password: password,
//       },
//     });
//     if (res) {
//       console.log("Login successful");
//       const cookieStore = await cookies();
//       cookieStore.set("user", JSON.stringify({ id: res.id, email: res.email }));
//       return redirect("/"); // Redirect to home page on successful login
//     }
//   } catch (error) {
//     console.log("Error logging in:", error);
//   }
// }

export async function FindMovies() {
  const movies = await prisma.movieData.findMany();
  console.log(movies)
  return movies;
}
