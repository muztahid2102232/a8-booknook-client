"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const API = process.env.NEXT_PUBLIC_SERVER_URL;

export default function BorrowButton({ bookId, bookTitle, bookImage }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleOpen() {
    if (!session) {
      toast.error("Please log in to borrow a book.");
      router.push("/log-in");
      return;
    }
    setOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API}/borrows`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId,
          bookTitle,
          bookImage,
          userEmail: session.user.email,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Could not borrow this book.");
      }

      toast.success("Book borrowed successfully!");
      setOpen(false);
    } catch (err) {
      toast.error(
        err.message || "Could not borrow this book. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="w-full rounded-full bg-[#6366F1] px-8 py-3 font-sans text-lg text-white transition-colors hover:bg-[#4338CA] md:w-fit"
      >
        Borrow This Book
      </button>

      <Dialog open={open} onOpenChange={(value) => !loading && setOpen(value)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl">
              Borrow this book
            </DialogTitle>
            <DialogDescription>
              Confirm your details to borrow &quot;{bookTitle}&quot;. You will
              have 14 days to return it.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="borrow-name">Your name</Label>
              <Input
                id="borrow-name"
                value={session?.user?.name ?? ""}
                readOnly
                className="bg-gray-50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="borrow-email">Your email</Label>
              <Input
                id="borrow-email"
                value={session?.user?.email ?? ""}
                readOnly
                className="bg-gray-50"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-[#6366F1] text-white hover:bg-[#4338CA]"
              >
                {loading ? "Confirming..." : "Confirm Borrow"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
