import { Search, BookOpen, CalendarDays, Undo2 } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Find a book",
    text: "Browse the collection shared by our community and pick the book you like.",
  },
  {
    icon: BookOpen,
    title: "Borrow it",
    text: "Open the book, click Borrow, and confirm your details in a few seconds.",
  },
  {
    icon: CalendarDays,
    title: "Enjoy reading",
    text: "Keep the book for 14 days and read at your own pace.",
  },
  {
    icon: Undo2,
    title: "Return it",
    text: "Return the book from your My Borrows page so someone else can enjoy it.",
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full bg-[#F8F8FF] px-4 py-12 sm:px-6 md:px-10 md:py-16">
      <div className="mb-12 text-center">
        <h2 className="mb-2 font-heading text-3xl sm:text-4xl">How Borrowing Works</h2>
        <p className="font-dmsans text-gray-500">
          Four simple steps from browsing to returning.
        </p>
        <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#818CF8]" />
      </div>

      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="relative rounded-xl border border-[#EAEAEA] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="absolute left-4 top-4 font-heading text-3xl text-[#818CF8]/40">
                {index + 1}
              </span>

              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#818CF8]/15">
                <Icon className="size-7 text-[#4F46E5]" />
              </div>

              <h3 className="mb-2 font-heading text-xl">{step.title}</h3>
              <p className="font-dmsans text-sm leading-relaxed text-gray-500">
                {step.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
