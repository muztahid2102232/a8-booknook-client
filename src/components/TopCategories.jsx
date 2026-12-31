import Link from "next/link";
import { Sparkles, FlaskConical, Landmark, Smile, Library } from "lucide-react";

const categories = [
  { name: "Fiction", icon: Sparkles, text: "Novels and stories" },
  { name: "Science", icon: FlaskConical, text: "Discover how things work" },
  { name: "History", icon: Landmark, text: "Learn from the past" },
  { name: "Kids", icon: Smile, text: "Books for young readers" },
  { name: "Others", icon: Library, text: "Everything else" },
];

export default function TopCategories() {
  return (
    <section className="w-full px-4 py-12 sm:px-6 md:px-10 md:py-16">
      <div className="mb-12 text-center">
        <h2 className="mb-2 font-heading text-3xl sm:text-4xl">Top Categories</h2>
        <p className="font-dmsans text-gray-500">
          Explore books by the topics you love.
        </p>
        <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#818CF8]" />
      </div>

      <div className="grid w-full grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.name}
              href={`/all-books?category=${cat.name}`}
              className="group flex flex-col items-center rounded-xl border border-[#EAEAEA] bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-[#818CF8] hover:shadow-lg sm:p-6"
            >
              <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#818CF8]/15 transition-colors group-hover:bg-[#6366F1]">
                <Icon className="size-7 text-[#4F46E5] transition-colors group-hover:text-white" />
              </div>
              <h3 className="mb-1 font-heading text-xl">{cat.name}</h3>
              <p className="font-dmsans text-sm text-gray-500">{cat.text}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
