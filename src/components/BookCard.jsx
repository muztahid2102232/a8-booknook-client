import Image from "next/image";
import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <div className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#EAEAEA] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-gray-100">
        <Image
          src={book.image}
          alt={book.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-[#818CF8]/15 px-3 py-1 font-sans text-xs font-medium text-[#4F46E5]">
          {book.category}
        </span>

        <div className="flex-1">
          <h3 className="font-heading text-xl leading-snug line-clamp-2 break-words">
            {book.title}
          </h3>
          <p className="mt-1 font-sans text-sm text-gray-500">
            by {book.author}
          </p>
        </div>

        <Link
          href={`/all-books/${book._id}`}
          className="mt-2 block rounded-full bg-[#6366F1] px-6 py-2.5 text-center font-sans text-base text-white transition-colors hover:bg-[#4338CA]"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
