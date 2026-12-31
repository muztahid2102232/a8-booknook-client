"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, User, X } from "lucide-react";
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
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleLinks = navLinks.filter((link) => !link.private || session);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  async function handleLogout() {
    setMobileOpen(false);
    await signOut();
    router.push("/");
    router.refresh();
  }

  const userName = session?.user?.name || "User";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="relative z-40 bg-[#FFFFFF]">
      <div className="flex items-center justify-between gap-3.5 border-b border-[#EAEAEA] bg-[#FFFFFF] px-4 py-4 sm:px-6 lg:px-8 lg:py-5 xl:px-10">
        {/* Left: logo */}
        <Link href="/" className="shrink-0">
          <Image
            alt="BookNook logo"
            width={150}
            height={150}
            className="h-auto w-32 sm:w-36 xl:w-[150px]"
            src="/booknook-logo-playfair.svg"
          />
        </Link>

        {/* Middle: links */}
        <div className="hidden lg:flex lg:gap-5 xl:gap-14.5 px-auto">
          {visibleLinks.map((nav) => (
            <NavLink key={nav.href} href={nav.href}>
              {nav.name}
            </NavLink>
          ))}
        </div>

        {/* Right: auth area */}
        <div className="flex items-center gap-3">
          <div className="font-dmsans hidden items-center gap-4 lg:flex xl:gap-7.5">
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

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-md p-2 text-[#171738] transition-colors hover:bg-gray-100 lg:hidden"
          >
            {mobileOpen ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-[#EAEAEA] bg-[#FFFFFF] px-4 pb-6 pt-3 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-3 py-2">
            {visibleLinks.map((nav) => (
              <NavLink key={nav.href} href={nav.href}>
                {nav.name}
              </NavLink>
            ))}
          </ul>

          <div className="font-dmsans mt-4 border-t border-[#EAEAEA] pt-4">
            {isPending ? (
              <div className="size-10 animate-pulse rounded-full bg-gray-200" />
            ) : session ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarImage
                      src={session?.user?.image || undefined}
                      alt={userName}
                    />
                    <AvatarFallback className="bg-[#818CF8] text-white">
                      {initial}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate font-dmsans text-base">{userName}</p>
                    <p className="truncate font-dmsans text-xs text-gray-500">
                      {session.user.email}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#4F46E5] px-4 py-2 text-[#4F46E5]"
                  >
                    <User className="size-4" />
                    My Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-red-200 px-4 py-2 text-red-600 cursor-pointer"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link
                  href="/log-in"
                  className="flex-1 cursor-pointer border border-[#4F46E5] px-5 py-2 text-center text-[18px] text-[#4F46E5]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="flex-1 cursor-pointer bg-[#4F46E5] px-5 py-2 text-center text-[18px] text-[#FFFFFF]"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
