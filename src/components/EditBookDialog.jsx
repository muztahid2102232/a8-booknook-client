"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import verifyToken from "@/lib/VerifyToken";

const API = process.env.NEXT_PUBLIC_SERVER_URL;
const categories = ["Fiction", "Science", "History", "Kids", "Others"];

export default function EditBookDialog({ book, userEmail, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: book.title,
    author: book.author,
    description: book.description,
  });
  const [category, setCategory] = useState(book.category);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const imageFile = new FormData(e.currentTarget).get("image");
    const hasNewImage = imageFile && imageFile.size > 0;

    if (hasNewImage) {
      if (!imageFile.type.startsWith("image/")) {
        setError("The selected file must be an image.");
        return;
      }
      if (imageFile.size > 4 * 1024 * 1024) {
        setError("The image must be smaller than 4 MB.");
        return;
      }
    }

    setLoading(true);
    try {
      let imageUrl = book.image;

      if (hasNewImage) {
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
        imageUrl = uploaded.url;
      }

      const updates = {
        title: form.title.trim(),
        author: form.author.trim(),
        category,
        description: form.description.trim(),
        image: imageUrl,
      };
      const token = await verifyToken();


      const res = await fetch(`${API}/books/${book._id}`, {
        method: "PATCH",
        headers: { authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ ...updates, userEmail }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update the book.");

      onSaved({ ...book, ...updates });
      toast.success("Book updated successfully!");
      onClose();
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !loading && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Edit book</DialogTitle>
          <DialogDescription>
            Change the details and save your updates.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Book title</Label>
            <Input
              id="edit-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-author">Author name</Label>
            <Input
              id="edit-author"
              name="author"
              value={form.author}
              onChange={handleChange}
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
            <Label htmlFor="edit-image">Book image (optional)</Label>
            <Input id="edit-image" name="image" type="file" accept="image/*" />
            <p className="text-xs text-gray-500">
              Leave empty to keep the current image.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Short description</Label>
            <Textarea
              id="edit-description"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-[#4F46E5] text-white hover:bg-[#4338CA]"
            >
              {loading ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
