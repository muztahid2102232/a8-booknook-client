"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";

export default function SignInPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with your real login request
const formData = new FormData(e.currentTarget);
const data = Object.fromEntries(formData.entries());
      console.log("Login data:", data);
      const { data:UserData, error } = await signIn.email({
    email: data.email, 
    password: data.password,
  });
  console.log("User data:", UserData);
  router.push("/"); 
    } catch (err) {
      setError("Login failed. Please try again.");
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
    <section className="grid min-h-[calc(100vh-80px)] md:grid-cols-2 p-15">
      {/* Left: image (hidden on small screens) */}
      <div className="relative hidden md:block rounded-bl-2xl rounded-tl-2xl">
        <Image
          src="/reading-books-1.jpg"
          alt="Books on a shelf"
          fill
          sizes="100%"
          priority 
          className="object-cover "
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute top-50 left-30 right-10 text-white">
          <h2 className="font-dmsans text-4xl mb-2">
            <span className="text-[#818CF8]">Welcome</span> back
          </h2>
          <p className="font-dmsans text-lg text-[#E5E5E5]">
            Sign in to continue borrowing and sharing books.
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center bg-white px-6 py-12">
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">
          <div>
            <h1 className="font-heading text-4xl mb-1">Login</h1>
            <p className="font-dmsans text-gray-500">
              Enter your details to access your account.
            </p>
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
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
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
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6d78e6] cursor-pointer text-white hover:bg-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2"
          >
            {loading ? "Logging in..." : "Login"}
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
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#818CF8] hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
