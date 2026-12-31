"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn, signUp } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";

function validatePassword(password) {
  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must have at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must have at least one lowercase letter.";
  }
  return "";
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      setPasswordError(value ? validatePassword(value) : "");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const pwError = validatePassword(form.password);
    if (pwError) {
      setPasswordError(pwError);
      return; // stop: do not register with an invalid password
    }

    setLoading(true);
    try {
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        console.log("Registration data:", data);
      const { data: userData, error } = await signUp.email({
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
        image: data.photoURL.trim(),
      });
      console.log("User data:", userData);

      if (error) {
        setError(error.message || "Registration failed. Please try again.");
        return;
      }

      router.push("/log-in");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

    async function handleGoogleSignUp() {
        const resData = await signIn.social({
            provider: "google",
        });
    }

  return (
    <section className="grid min-h-[calc(100vh-80px)] md:grid-cols-2 p-4 sm:p-6 md:p-10 lg:p-15">
      {/* Left: form */}
      <div className="flex items-center justify-center bg-white px-4 py-8 sm:px-6 sm:py-12 ">
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl mb-1">Create your account</h1>
            <p className="font-sans text-gray-500">
              Register to start borrowing and sharing books.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="photoURL">Photo URL</Label>
            <Input
              id="photoURL"
              name="photoURL"
              type="url"
              placeholder="https://example.com/photo.jpg"
              value={form.photoURL}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                className="pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#818CF8]"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {passwordError && (
              <p className="text-sm text-red-500">{passwordError}</p>
            )}
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6d78e6] cursor-pointer text-white hover:bg-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2"
          >
            {loading ? "Registering..." : "Register"}
          </Button>
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-500">or</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleSignUp}
            className="w-full"
          >
            <FcGoogle className="size-5" />
            Continue with Google
          </Button>

          <p className="text-center font-sans text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/log-in" className="text-[#6366F1] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>

      {/* Right: image (hidden on small screens) */}
      <div className="relative hidden md:block overflow-hidden">
        <Image
          src="/reading-books-3.jpg"
          alt="Books on a shelf"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute top-50 left-6 right-6 lg:left-12 lg:right-10 xl:left-30 text-white">
          <h2 className="font-heading text-3xl lg:text-4xl mb-2">
            Join <span className="text-[#6366F1]">BookNook</span>{" "}
          </h2>
          <p className="font-dmsans text-base lg:text-lg text-[#E5E5E5]">
            Find your next favorite book and share your own.
          </p>
        </div>
      </div>
    </section>
  );
}
