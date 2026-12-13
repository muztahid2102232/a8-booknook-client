"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import NavLink from "@/components/NavLink";
import { useSession, signOut } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
const navLinks = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/all-books" },
  { name: "Add Book", href: "/add-book", private: true },
  { name: "My Books", href: "/my-books", private: true },
  { name: "My Borrows", href: "/my-borrows", private: true },
];

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const visibleLinks = navLinks.filter((link) => !link.private || session);

  async function handleLogout() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  const userName = session?.user?.name || "User";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <div className="flex items-center justify-between gap-3.5 px-10 py-5 bg-[#FFFFFF] border-b border-[#EAEAEA]">
      {/* Left: logo */}
      <Link href="/">
        <Image
          alt="BookNook logo"
          width={150}
          height={150}
          src="/booknook-logo-playfair.svg"
        />
      </Link>

      {/* Middle: links */}
      <div className="flex gap-14.5 px-auto">
        {visibleLinks.map((nav) => (
          <NavLink key={nav.href} href={nav.href}>
            {nav.name}
          </NavLink>
        ))}
      </div>

      {/* Right: auth area */}
      <div className="font-dmsans flex items-center gap-7.5">
        {isPending ? (
          <div className="size-10 animate-pulse rounded-full bg-gray-200" />
        ) : session ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              aria-label="Open user menu"
            >
              <Avatar className="size-10 cursor-pointer">
                <AvatarImage
                  src={session?.user?.image || undefined}
                  alt={userName}
                />
                <AvatarFallback className="bg-[#818CF8] text-white">
                  {initial}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>
                  <p className="truncate font-dmsans text-base">{userName}</p>
                  <p className="truncate font-dmsans text-xs font-normal text-gray-500">
                    {session.user.email}
                  </p>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => router.push("/profile")}
                className="cursor-pointer"
              >
                <User className="size-4" />
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleLogout}
                className="cursor-pointer text-red-600 focus:text-red-600"
              >
                <LogOut className="size-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <>
            <Link
              href="/log-in"
              className="text-[18px] font-dmsans cursor-pointer border border-[#4F46E5] px-5 py-2 text-[#4F46E5]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="text-[18px] font-dmsans cursor-pointer bg-[#4F46E5] text-[#FFFFFF] px-5 py-2"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
