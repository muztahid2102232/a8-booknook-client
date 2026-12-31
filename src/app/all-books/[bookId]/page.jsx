import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BorrowButton from "@/components/BorrowButton";
import verifyToken from "@/lib/VerifyToken";

const API = process.env.NEXT_PUBLIC_SERVER_URL || process.env.SERVER_URL;

async function getBook(bookId) {
  try {
    const token = await verifyToken();
    const res = await fetch(`${API}/books/${encodeURIComponent(bookId)}`, {
      cache: "no-store",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json().catch(() => null);

    if (res.ok && data && !Array.isArray(data) && data._id) {
      return { book: data, error: "" };
    }

    // Fallback when a backend /books/:email route shadows /books/:id
    if (Array.isArray(data) || !res.ok || !data) {
      const listRes = await fetch(`${API}/books`, { cache: "no-store" });
      if (listRes.ok) {
        const books = await listRes.json();
        const matched = Array.isArray(books)
          ? books.find((item) => item._id?.toString() === bookId)
          : null;
        if (matched) {
          return { book: matched, error: "" };
        }
        return { book: null, error: "Book not found." };
      }
    }

    return { book: null, error: data?.error || "Could not load the book." };
  } catch (err) {
    return { book: null, error: "Could not load the book." };
  }
}


export default async function BookDetailsPage({ params }) {
  const { bookId } = await params;
  const { book, error } = await getBook(bookId);

  if (error || !book) {
    return (
      <div className="py-20 text-center font-sans">
        <p className="mb-4 text-red-500">{error || "Book not found."}</p>
        <Link href="/all-books" className="text-[#6366F1] hover:underline">
          Back to all books
        </Link>
      </div>
    );
  }


  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-10 md:py-12">
      <Link
        href="/all-books"
        className="mb-8 inline-flex items-center gap-2 font-sans text-gray-500 transition-colors hover:text-[#6366F1]"
      >
        <ArrowLeft className="size-4" />
        Back to all books
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Left: image */}
        <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border border-[#EAEAEA] bg-gray-100">
          <Image
            src={book.image}
            alt={book.title}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Right: details */}
        <div className="flex min-w-0 flex-col gap-6">
          <span className="w-fit rounded-full bg-[#818CF8]/15 px-4 py-1 font-sans text-sm font-medium text-[#4F46E5]">
            {book.category}
          </span>

          <div>
            <h1 className="font-heading break-words text-3xl leading-tight sm:text-4xl md:text-5xl">
              {book.title}
            </h1>
            <p className="mt-2 font-sans break-words text-lg text-gray-500 sm:text-xl">
              by {book.author}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-sans text-lg font-medium">Description</h2>
            <p className="font-sans break-words leading-relaxed text-gray-600">
              {book.description}
            </p>
          </div>

          {/* Added by */}
          <div className="rounded-xl border border-[#EAEAEA] bg-white p-5">
            <h2 className="mb-4 font-sans text-sm font-medium uppercase tracking-wide text-black">
              Added by
            </h2>
            <div className="flex items-center gap-4">
              <div className="min-w-0 font-sans">
                <p className=" text-lg font-medium">{book.userName}</p>
              </div>
            </div>
          </div>

          <BorrowButton
            bookId={bookId}
            bookTitle={book.title}
            bookImage={book.image}
            availableCopies={book.availableCopies}
            totalCopies={book.totalCopies}
          />
        </div>
      </div>
    </section>
  );
}
