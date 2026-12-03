import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Mail } from "lucide-react";
import BorrowButton from "@/components/BorrowButton";

async function getBook(bookId) {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/books/${bookId}`, {
      cache: "no-store",
    });
    const data = await res.json();
    if (!res.ok) {
      return { book: null, error: data.error || "Could not load the book." };
    }
    return { book: data, error: "" };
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
        <Link href="/all-books" className="text-[#818CF8] hover:underline">
          Back to all books
        </Link>
      </div>
    );
  }

  const addedDate = new Date(book.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const initial = book.userName?.charAt(0).toUpperCase() || "?";

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:px-10">
      <Link
        href="/all-books"
        className="mb-8 inline-flex items-center gap-2 font-sans text-gray-500 transition-colors hover:text-[#818CF8]"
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
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-[#818CF8]/15 px-4 py-1 font-sans text-sm font-medium text-[#4F46E5]">
            {book.category}
          </span>

          <div>
            <h1 className="font-heading text-4xl leading-tight md:text-5xl">
              {book.title}
            </h1>
            <p className="mt-2 font-sans text-xl text-gray-500">
              by {book.author}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-sans text-lg font-medium">Description</h2>
            <p className="font-sans leading-relaxed text-gray-600">
              {book.description}
            </p>
          </div>

          {/* Added by */}
          <div className="rounded-xl border border-[#EAEAEA] bg-white p-5">
            <h2 className="mb-4 font-sans text-sm font-medium uppercase tracking-wide text-gray-400">
              Added by
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#818CF8] font-sans text-lg font-medium text-white">
                {initial}
              </div>
              <div className="min-w-0 font-sans">
                <p className="truncate text-lg font-medium">{book.userName}</p>
                <p className="flex items-center gap-2 truncate text-sm text-gray-500">
                  <Mail className="size-4 shrink-0 text-[#818CF8]" />
                  {book.userEmail}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="size-4 shrink-0 text-[#818CF8]" />
                  {addedDate}
                </p>
              </div>
            </div>
          </div>

          <BorrowButton bookId={bookId} />
        </div>
      </div>
    </section>
  );
}
