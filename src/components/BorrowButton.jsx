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
import verifyToken from "@/lib/VerifyToken";

const API = process.env.NEXT_PUBLIC_SERVER_URL;

export default function BorrowButton({
  bookId,
  bookTitle,
  bookImage,
  availableCopies = 0,
  totalCopies = 0,
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copies, setCopies] = useState(availableCopies);

  const notAvailable = copies <= 0;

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
      const token = await verifyToken();
      const response = await fetch(`${API}/borrows`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          bookId,
          bookTitle,
          bookImage,
          userEmail: session?.user?.email,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.code === "NO_COPIES") setCopies(0);
        throw new Error(data.error || "Could not borrow this book.");
      }

      setCopies((c) => Math.max(0, c - 1));
      toast.success("Book borrowed successfully!");
      setOpen(false);
    } catch (err) {
      toast.error(
        err.message || "Could not borrow this book. Please try again.",
      );
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="flex flex-col gap-3 md:items-start">
        <p className="font-dmsans text-sm text-gray-500">
          {notAvailable
            ? "No copies left right now."
            : `${copies} of ${totalCopies} copies available`}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={notAvailable}
          className="w-full rounded-full bg-[#6366F1] px-8 py-3 font-sans text-lg text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 disabled:hover:bg-gray-300 md:w-fit"
        >
          {notAvailable ? "Not Available" : "Borrow This Book"}
        </button>
      </div>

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

            <div className="flex flex-wrap justify-end gap-3 pt-2">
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
