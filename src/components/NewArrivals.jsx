import Image from "next/image";
import Link from "next/link";

async function getLatestBooks() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/latest-books`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data.slice(0, 6) : [];
  } catch (err) {
    return [];
  }
}

export default async function NewArrivals() {
  const books = await getLatestBooks();

  return (
    <section className="w-full px-4 py-12 sm:px-6 md:px-10 md:py-16">
      <div className="mb-10 text-center">
        <h2 className="mb-2 font-heading text-3xl sm:text-4xl">New Arrivals</h2>
        <p className="font-dmsans text-gray-500">
          Fresh books just added by our community.
        </p>
        <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#818CF8]" />
      </div>

      {books.length === 0 ? (
        <p className="py-10 text-center font-dmsans text-gray-500">
          No books have been added yet.
        </p>
      ) : (
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {books.map((book) => (
            <div
              key={book._id}
              className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#EAEAEA] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-gray-100">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="w-fit rounded-full bg-[#818CF8]/15 px-3 py-1 font-dmsans text-xs font-medium text-[#4F46E5]">
                  {book.category}
                </span>

                <div className="flex-1">
                  <h3 className="line-clamp-2 font-heading text-xl leading-snug">
                    {book.title}
                  </h3>
                  <p className="mt-1 font-dmsans text-sm text-gray-500">
                    by {book.author}
                  </p>
                </div>

                <Link
                  href={`/all-books/${book._id}`}
                  className="mt-2 block rounded-full bg-[#6366F1] px-6 py-2.5 text-center font-dmsans text-base text-white transition-colors hover:bg-[#4338CA]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <Link
          href="/all-books"
          className="inline-block rounded-full border border-[#4F46E5] px-8 py-3 font-dmsans text-lg text-[#4F46E5] transition-colors hover:bg-[#4F46E5] hover:text-white"
        >
          See All Books
        </Link>
      </div>
    </section>
  );
}
