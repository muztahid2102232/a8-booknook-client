"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSession } from "@/lib/auth-client";
import verifyToken from "@/lib/VerifyToken";

const categories = ["Fiction", "Science", "History", "Kids", "Others"];

export default function AddBookPage() {
  const { data: session, isPending } = useSession();
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const imageFile = formData.get("image");
    if (!category) {
      setError("Please select a category.");
      return;
    }
    const totalCopies = Number(formData.get("totalCopies"));
    if (!Number.isInteger(totalCopies) || totalCopies < 1) {
      setError("Total copies must be a whole number of at least 1.");
      return;
    }
    if (!imageFile || imageFile.size === 0) {
      setError("Please choose a book image.");
      return;
    }
    if (!imageFile.type.startsWith("image/")) {
      setError("The selected file must be an image.");
      return;
    }
    if (imageFile.size > 4 * 1024 * 1024) {
      setError("The image must be smaller than 4 MB.");
      return;
    }

    setLoading(true);
    try {
      // 1. Upload the image through your ImgBB route
      const uploadData = new FormData();
      uploadData.append("image", imageFile);

      const uploadRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: uploadData,
        },
      );
      const uploaded = await uploadRes.json();
      if (!uploadRes.ok)
        throw new Error(uploaded.error || "Image upload failed.");

      const token = await verifyToken();

      // 2. Save the book in the database
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/books`, {
        method: "POST",
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.get("title"),
          author: formData.get("author"),
          category,
          image: uploaded.data.url,
          description: formData.get("description"),
          totalCopies,
          userName: session.user.name,
          userEmail: session.user.email,
        }),
      });
      const data = await res.json();
      console.log("Add book response:", data);
      if (!res.ok) throw new Error(data.error || "Could not add the book.");

      toast.success("Book added successfully!");
      formElement.reset();
      setCategory("");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (isPending) {
    return <p className="p-10 text-center font-sans">Loading...</p>;
  }

  if (!session) {
    return (
      <p className="p-10 text-center font-sans">Please log in to add a book.</p>
    );
  }

  return (
    <section className="flex justify-center bg-[#FAFAFA] px-4 py-8 sm:px-6 md:py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full bg-[#FFFFFF] max-w-xl space-y-5 p-6 sm:p-10 md:p-13.5 rounded-2xl"
      >
        <div className="text-center mb-5">
          <h1 className="font-heading text-3xl sm:text-4xl mb-1">Add a new book</h1>
          <p className="font-dmsans text-gray-500">
            Share a book with the BookNook community.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="title">Book title</Label>
          <Input
            id="title"
            name="title"
            placeholder="Enter the book title"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="author">Author name</Label>
          <Input
            id="author"
            name="author"
            placeholder="Enter the author name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="image">Book image</Label>
          <Input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            required
            className="file:bg-[#818CF8] file:text-white file:border-none file:px-3 file:rounded-2xl hover:file:bg-[#6d78e6]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Short description</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Write a short description of the book"
            rows={4}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="totalCopies">Total copies</Label>
          <Input
            id="totalCopies"
            name="totalCopies"
            type="number"
            min="1"
            step="1"
            defaultValue="1"
            required
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="userName">Your name</Label>
            <Input
              id="userName"
              value={session.user.name ?? ""}
              readOnly
              className="bg-gray-50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="userEmail">Your email</Label>
            <Input
              id="userEmail"
              value={session.user.email ?? ""}
              readOnly
              className="bg-gray-50"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-[#6366F1] text-white hover:bg-[#6d78e6]"
        >
          {loading ? "Adding..." : "Add Book"}
        </Button>
      </form>
    </section>
  );
}
