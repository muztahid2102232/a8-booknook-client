"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import EditBookDialog from "@/components/EditBookDialog";
import DeleteBookDialog from "@/components/DeleteBookDialog";
import verifyToken from "@/lib/VerifyToken";

const API = process.env.NEXT_PUBLIC_SERVER_URL;

export default function MyBooksPage() {
  const { data: session, isPending } = useSession();
  const email = session?.user?.email;

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!email) return;

    let cancelled = false;
    async function loadBooks() {
      setLoading(true);
      setError("");
      try {
      const token = await verifyToken();

        const res = await fetch(
          `${API}/books?email=${encodeURIComponent(email)}`,
          {
            cache: "no-store",
            headers: { authorization: `Bearer ${token}` },
          },
        );
        const data = await res.json().catch(() => null);
        if (!res.ok)
          throw new Error(data?.error || "Could not load your books.");
        if (!cancelled) {
          const userBooks = Array.isArray(data)
            ? data.filter((book) => book.userEmail === email)
            : [];
          setBooks(userBooks);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    loadBooks();

    return () => {
      cancelled = true;
    };
  }, [email]);

  async function handleDelete() {
    setDeleting(true);
    try {
            const token = await verifyToken();

      const res = await fetch(`${API}/books/${deletingBook._id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not delete the book.");

      setBooks((prev) => prev.filter((b) => b._id !== deletingBook._id));
      toast.success("Book deleted successfully.");
      setDeletingBook(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  }

  function handleSaved(updated) {
    setBooks((prev) => prev.map((b) => (b._id === updated._id ? updated : b)));
  }

  if (isPending) {
    return (
      <p className="py-20 text-center font-sans text-gray-500">Loading...</p>
    );
  }

  if (!session) {
    return (
      <p className="py-20 text-center font-sans text-gray-500">
        Please{" "}
        <Link href="/log-in" className="text-[#4F46E5] hover:underline">
          log in
        </Link>{" "}
        to see your books.
      </p>
    );
  }

  return (
    <section className="px-4 py-8 sm:px-6 md:px-10 md:py-12">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-3xl sm:text-4xl mb-2">My Books</h1>
        <p className="font-dmsans text-gray-500">
          Manage the books you have added.
        </p>
      </div>

      {loading && (
        <p className="py-20 text-center font-sans text-gray-500">
          Loading your books...
        </p>
      )}

      {error && (
        <p className="py-20 text-center font-dmsans text-red-500">{error}</p>
      )}

      {!loading && !error && books.length === 0 && (
        <div className="py-20 text-center font-dmsans text-gray-500">
          <p className="mb-4">You haven&apos;t added any books yet.</p>
          <Link
            href="/add-book"
            className="rounded-full bg-[#4F46E5] px-6 py-2.5 text-white transition-colors hover:bg-[#4338CA]"
          >
            Add a book
          </Link>
        </div>
      )}

      {!loading && !error && books.length > 0 && (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {books.map((book) => (
            <div
              key={book._id}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-[#EAEAEA] bg-white"
            >
              <div className="relative aspect-4/3 w-full bg-gray-100">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="w-fit rounded-full bg-[#818CF8]/15 px-3 py-1 font-sans text-xs font-medium text-[#4F46E5]">
                  {book.category}
                </span>

                <div className="flex-1">
                  <h3 className="font-heading text-xl leading-snug line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm text-gray-500">
                    by {book.author}
                  </p>
                </div>

                <div className="mt-2 flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditingBook(book)}
                    className="flex-1 hover:border-[#4F46E5] hover:text-[#4F46E5]"
                  >
                    <Pencil className="size-4" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDeletingBook(book)}
                    className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingBook && (
        <EditBookDialog
          key={editingBook._id}
          book={editingBook}
          userEmail={email}
          onClose={() => setEditingBook(null)}
          onSaved={handleSaved}
        />
      )}

      <DeleteBookDialog
        book={deletingBook}
        deleting={deleting}
        onCancel={() => setDeletingBook(null)}
        onConfirm={handleDelete}
      />
    </section>
  );
}
