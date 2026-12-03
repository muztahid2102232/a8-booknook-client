"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function BorrowButton({ bookId }) {
  const [loading, setLoading] = useState(false);

  async function handleBorrow() {
    setLoading(true);
    try {
      // TODO: send the borrow request here, using bookId
      console.log("Borrowing book:", bookId);
      toast.success("Borrow request sent!");
    } catch (err) {
      toast.error("Could not borrow this book. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleBorrow}
      disabled={loading}
      className="w-full rounded-full bg-[#818CF8] px-8 py-3 font-sans text-lg text-white transition-colors hover:bg-[#6d78e6] disabled:opacity-60 md:w-fit"
    >
      {loading ? "Borrowing..." : "Borrow This Book"}
    </button>
  );
}
