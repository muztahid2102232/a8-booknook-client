"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { CalendarDays, Undo2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import verifyToken from "@/lib/VerifyToken";

const API = process.env.NEXT_PUBLIC_SERVER_URL;

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function MyBorrowsPage() {
  const { data: session, isPending } = useSession();
  console.log("Session data:", session); // Log the session data for debugging
  const email = session?.user?.email;

  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [returningId, setReturningId] = useState(null);

  useEffect(() => {
    if (!email) return;
    console.log("Fetching borrows for email:", email); // Log the email for debugging

    async function loadBorrows() {
      try {
        const token = await verifyToken();
        console.log("JWT Token for borrows:", token); // Log the token for debugging
        const res = await fetch(
          `${API}/borrows?email=${encodeURIComponent(email)}`,
          {
            cache: "no-store",
            headers: { authorization: `Bearer ${token}` },
          },
        );
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || "Could not load your borrows.");
        setBorrows(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadBorrows();
  }, [email]);

  async function handleReturnBook(id) {
    setReturningId(id);
    try {
      const token = await verifyToken();
      const res = await fetch(`${API}/borrows/${id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userEmail: email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not return the book.");

      setBorrows((prev) => prev.filter((b) => b._id !== id));
      toast.success("Book returned successfully.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setReturningId(null);
    }
  }

  if (isPending) {
    return (
      <p className="py-20 text-center font-dmsans text-gray-500">Loading...</p>
    );
  }

  if (!session) {
    return (
      <p className="py-20 text-center font-dmsans text-gray-500">
        Please{" "}
        <Link href="/log-in" className="text-[#4F46E5] hover:underline">
          log in
        </Link>{" "}
        to see your borrowed books.
      </p>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="flex min-h-48 items-center justify-center px-4 py-8 text-center md:h-56 md:py-0">
        <div>
          <h1 className="mb-2 font-heading text-2xl text-black sm:text-3xl md:text-4xl">
            My Borrowed Books
          </h1>
          <p className="mt-3 font-dmsans text-sm text-gray-500 md:text-lg">
            Keep track of your borrowed books and return them on time.
          </p>
          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#818CF8]" />
        </div>
      </section>

      {/* Table card */}
      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-8">
        <div className="rounded-2xl border border-[#EAEAEA] bg-white p-4 shadow-sm md:p-7">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl text-[#171738]">
                Borrowed books
              </h2>
              <p className="mt-1 font-dmsans text-sm text-gray-500">
                Books you have currently borrowed.
              </p>
            </div>

            <div className="rounded-xl bg-[#EEEEFF] px-5 py-3">
              <p className="font-dmsans text-xs text-gray-500">
                Total borrowed
              </p>
              <p className="font-dmsans text-2xl text-center font-bold text-[#4F46E5]">
                {borrows.length}
              </p>
            </div>
          </div>

          {loading && (
            <p className="py-16 text-center font-dmsans text-gray-500">
              Loading your borrows...
            </p>
          )}

          {error && (
            <p className="py-16 text-center font-dmsans text-red-500">
              {error}
            </p>
          )}

          {!loading && !error && borrows.length === 0 && (
            <div className="py-16 text-center font-dmsans">
              <h3 className="font-heading text-xl text-[#171738]">
                No borrowed books yet
              </h3>
              <p className="mt-2 text-gray-500">
                Explore our collection and borrow your first book.
              </p>
              <Link
                href="/all-books"
                className="mt-6 inline-block rounded-full bg-[#6366F1] px-7 py-3 text-white transition-colors hover:bg-[#4338CA]"
              >
                Browse Books
              </Link>
            </div>
          )}

          {!loading && !error && borrows.length > 0 && (
            <>
              {/* Mobile cards: keeps Return Book button visible without horizontal scrolling */}
              <div className="space-y-4 md:hidden">
                {borrows.map((borrow) => {
                  const overdue = new Date(borrow.returnDate) < new Date();

                  return (
                    <div
                      key={borrow._id}
                      className="rounded-xl border border-gray-100 bg-white p-4 font-dmsans shadow-xs"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg border bg-gray-100">
                          <Image
                            src={borrow.bookImage}
                            alt={borrow.bookTitle}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1 space-y-2">
                          <Link
                            href={`/all-books/${borrow.bookId}`}
                            className="block break-words font-medium text-[#171738] hover:text-[#4F46E5]"
                          >
                            {borrow.bookTitle}
                          </Link>

                          <div className="text-xs text-gray-600 sm:text-sm">
                            <p className="mb-0.5 text-gray-500">Borrow Date</p>
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays className="size-4 text-gray-400" />
                              {formatDate(borrow.borrowDate)}
                            </span>
                          </div>

                          <div className="text-xs sm:text-sm">
                            <p className="mb-0.5 text-gray-500">Return Date</p>
                            <span
                              className={`inline-flex items-center gap-1.5 font-medium ${
                                overdue ? "text-red-600" : "text-[#4F46E5]"
                              }`}
                            >
                              <CalendarDays className="size-4" />
                              {formatDate(borrow.returnDate)}
                              {overdue && (
                                <span className="text-xs">(overdue)</span>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-gray-100 pt-3">
                        <button
                          type="button"
                          onClick={() => handleReturnBook(borrow._id)}
                          disabled={returningId === borrow._id}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6366F1] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Undo2 className="size-4" />
                          {returningId === borrow._id
                            ? "Returning..."
                            : "Return Book"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tablet and desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-160 text-left font-dmsans">
                <thead className="bg-[#F0F0FF] text-[#25254B]">
                  <tr>
                    <th className="rounded-l-lg px-6 py-4 font-medium">
                      Image
                    </th>
                    <th className="px-6 py-4 font-medium">Title</th>
                    <th className="px-6 py-4 font-medium">Borrow Date</th>
                    <th className="px-6 py-4 font-medium">Return Date</th>
                    <th className="rounded-r-lg px-6 py-4 text-center font-medium">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {borrows.map((borrow) => {
                    const overdue = new Date(borrow.returnDate) < new Date();

                    return (
                      <tr
                        key={borrow._id}
                        className="transition-colors hover:bg-[#FAFAFF]"
                      >
                        <td className="px-6 py-4">
                          <div className="relative h-20 w-16 overflow-hidden rounded-lg border bg-gray-100">
                            <Image
                              src={borrow.bookImage}
                              alt={borrow.bookTitle}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <Link
                            href={`/all-books/${borrow.bookId}`}
                            className="font-medium text-[#171738] hover:text-[#4F46E5]"
                          >
                            {borrow.bookTitle}
                          </Link>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600">
                          <span className="inline-flex items-center gap-2">
                            <CalendarDays className="size-4 text-gray-400" />
                            {formatDate(borrow.borrowDate)}
                          </span>
                        </td>

                        <td
                          className={`px-6 py-4 text-sm font-medium ${
                            overdue ? "text-red-600" : "text-[#4F46E5]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <CalendarDays className="size-4" />
                            {formatDate(borrow.returnDate)}
                          </span>
                          {overdue && (
                            <span className="ml-2 text-xs">(overdue)</span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleReturnBook(borrow._id)}
                            disabled={returningId === borrow._id}
                            className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Undo2 className="size-4" />
                            {returningId === borrow._id
                              ? "Returning..."
                              : "Return Book"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
