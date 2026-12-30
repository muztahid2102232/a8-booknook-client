import BookCard from "@/components/BookCard";

export const dynamic = "force-dynamic";

export default async function AllBooksPage() {
    const res = await fetch(`${process.env.SERVER_URL}/books`, {
        cache: "no-store",
    });
    const books = await res.json();
    console.log("Fetched books:", books); // Log the fetched books for debugging


  return (
    <section className="px-10 py-12">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-4xl mb-2">All Books</h1>
        <p className="font-sans text-gray-500">
          Browse every book shared by our community.
        </p>
      </div>

      {books.length === 0 ? (
        <p className="py-20 text-center font-dmsans text-gray-500">
          No books have been added yet.
        </p>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <BookCard
              key={book._id.toString()}
              book={book}
            />
          ))}
        </div>
      )}
    </section>
  );
}
