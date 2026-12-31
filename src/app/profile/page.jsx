"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mail, User } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import Spinner from "@/components/Spinner";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session) router.replace("/log-in");
  }, [isPending, session, router]);

  if (isPending || !session) {
    return <Spinner />;
  }

  const { name, email } = session.user;

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FAFAFA] px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#EAEAEA] bg-white p-8 shadow-sm md:p-10">
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-heading text-4xl">My Profile</h1>
          <div className="mx-auto h-1 w-20 rounded-full bg-[#818CF8]" />
        </div>

        <dl className="space-y-6 font-dmsans">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#818CF8]/15">
              <User className="size-5 text-[#4F46E5]" />
            </div>
            <div className="min-w-0">
              <dt className="text-sm text-gray-400">Name</dt>
              <dd className="truncate text-lg">{name || "Not provided"}</dd>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#818CF8]/15">
              <Mail className="size-5 text-[#4F46E5]" />
            </div>
            <div className="min-w-0">
              <dt className="text-sm text-gray-400">Email</dt>
              <dd className="truncate text-lg">{email}</dd>
            </div>
          </div>
        </dl>
      </div>
    </main>
  );
}
