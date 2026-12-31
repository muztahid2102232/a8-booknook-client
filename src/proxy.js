import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  console.log("User in proxy:", user);
  if (!user) {
    return NextResponse.redirect(new URL("/log-in", request.url));
  }
}
export const config = {
  matcher: ["/add-book", "/my-books", "/my-borrows", "/all-books/:id"],
};
