import Link from "next/link";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-heading text-8xl text-[#818CF8]">404</p>
      <h1 className="mt-4 font-heading text-3xl">Page not found</h1>
      <p className="mt-2 max-w-md font-dmsans text-gray-500">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#6366F1] px-8 py-3 font-dmsans text-lg text-white transition-colors hover:bg-[#4338CA]"
      >
        Back to Home
      </Link>
    </section>
  );
}
