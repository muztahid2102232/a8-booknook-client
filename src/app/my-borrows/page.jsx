"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const initialBooks = [
  {
    id: "1",
    title: "Clean Code",
    author: "Robert C. Martin",
    image: "/books/clean-code.jpg",
    borrowDate: "Apr 28, 2025",
    returnDate: "May 12, 2025",
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    image: "/books/atomic-habits.jpg",
    borrowDate: "Apr 20, 2025",
    returnDate: "May 04, 2025",
  },
  {
    id: "3",
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    image: "/books/7-habits.jpg",
    borrowDate: "Apr 15, 2025",
    returnDate: "Apr 29, 2025",
  },
];

export default function MyBorrowsPage() {
  const [books, setBooks] = useState(initialBooks);
  const [returningId, setReturningId] = useState(null);

  const handleReturnBook = async (id) => {

    setReturningId(id);

    try {
      // Replace this endpoint with your actual backend API.
      const response = await fetch(`/api/borrow/${id}/return`, {
        method: "PATCH",
      });

      if (!response.ok) {
        throw new Error("Failed to return book");
      }

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    } catch (error) {
      alert(error.message);
    } finally {
      setReturningId(null);
    }
  };

  return (
    <main className="min-h-screen ">
      {/* Hero Section */}
      <section className="relative flex h-48 items-center justify-center px-4 text-center md:h-56">
        <div>
          <h1 className="text-3xl  text-black md:font-heading  mb-2">
            My Borrowed Books
          </h1>

          <p className=" font-dmsans mt-3 text-sm text-gray-500 md:text-lg">
            Keep track of your borrowed books and return them on time.
          </p>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#8585ff]" />
        </div>
      </section>

      {/* Borrowed Books Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-7">
          {/* Section Heading */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[#171738] md:text-2xl">
                My Borrowed Books
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Books you have currently borrowed.
              </p>
            </div>

            <div className="rounded-xl bg-[#eeeeff] px-5 py-3">
              <p className="text-xs text-gray-500">Total Borrowed</p>

              <p className="text-2xl font-bold text-[#5554dc]">
                {books.length}
              </p>
            </div>
          </div>

          {/* Empty State */}
          {books.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="text-xl font-semibold text-[#171738]">
                No borrowed books yet!
              </h3>

              <p className="mt-2 text-gray-500">
                Explore our collection and borrow your first book.
              </p>

              <Link
                href="/all-books"
                className="mt-6 inline-block rounded-full bg-[#6464e9] px-7 py-3 text-white transition hover:bg-[#4d4dcc]"
              >
                Browse Books
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="bg-[#f0f0ff] text-[#25254b]">
                    <tr>
                      <th className="rounded-l-lg px-6 py-5 font-semibold">
                        Image
                      </th>

                      <th className="px-6 py-5 font-semibold">Title</th>

                      <th className="px-6 py-5 font-semibold">Borrow Date</th>

                      <th className="px-6 py-5 font-semibold">Return Date</th>

                      <th className="rounded-r-lg px-6 py-5 text-center font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {books.map((book) => (
                      <tr
                        key={book.id}
                        className="transition hover:bg-[#fafaff]"
                      >
                        {/* Book Image */}
                        <td className="px-6 py-4">
                          <Image
                            height={80}
                            width={56}
                            src={book.image}
                            alt={book.title}
                            className="h-20 w-16 rounded-lg border object-cover"
                          />
                        </td>

                        {/* Book Title */}
                        <td className="px-6 py-4">
                          <h3 className="font-semibold text-[#171738]">
                            {book.title}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {book.author}
                          </p>
                        </td>

                        {/* Borrow Date */}
                        <td className="px-6 py-4 text-sm text-gray-600">
                          📅 {book.borrowDate}
                        </td>

                        {/* Return Date */}
                        <td className="px-6 py-4 text-sm font-medium text-[#6262df]">
                          📅 {book.returnDate}
                        </td>

                        {/* Return Button */}
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleReturnBook(book.id)}
                            disabled={returningId === book.id}
                            className="rounded-full bg-[#6464e9] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#4d4dcc] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {returningId === book.id
                              ? "Returning..."
                              : "↩ Return Book"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="space-y-4 md:hidden">
                {books.map((book) => (
                  <div
                    key={book.id}
                    className="rounded-xl border border-gray-100 p-4 shadow-sm"
                  >
                    <div className="flex gap-4">
                      <Image
                      height={112}
                      width={80}
                        src={book.image}
                        alt={book.title}
                        className="h-28 w-20 rounded-lg border object-cover"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold text-[#171738]">
                          {book.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {book.author}
                        </p>

                        <p className="mt-3 text-xs text-gray-500">
                          Borrowed: {book.borrowDate}
                        </p>

                        <p className="mt-1 text-xs font-medium text-[#6464e9]">
                          Return: {book.returnDate}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleReturnBook(book.id)}
                      disabled={returningId === book.id}
                      className="mt-4 w-full rounded-full bg-[#6464e9] py-2.5 text-sm font-medium text-white transition hover:bg-[#4d4dcc] disabled:opacity-50"
                    >
                      {returningId === book.id
                        ? "Returning..."
                        : "↩ Return Book"}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
