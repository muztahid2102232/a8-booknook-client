import Image from "next/image";
import NavLink from "./NavLink";
import Link from "next/link";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Books", href: "/all-books" },
    { name: "Add Book", href: "/add-book" },
    { name: "My Books", href: "/my-books" },
    { name: "My Borrows", href: "/my-borrows" },
  ];
  return (
    <div className="flex items-center justify-between gap-3.5 px-10 py-5 bg-[#FFFFFF] border-b border-[#EAEAEA]">
      <Image
        alt="image"
        width={150}
        height={150}
        src="/booknook-logo-playfair.svg"
      />
      <div className="flex gap-14.5 px-auto">
        {navLinks.map((nav) => (
          <NavLink key={nav.href} href={nav.href}>
           <Link href={nav.href} className="text-[18px] font-dmsans cursor-pointer">
             {nav.name}
           </Link>
          </NavLink>
        ))}
      </div>
      <div className="font-dmsans flex gap-7.5">
        <Link href="/log-in" className="text-[18px] font-dmsans cursor-pointer border border-[#4F46E5] px-5 py-2 text-[#4F46E5]">
          Login
        </Link>
        <Link href="/register" className="text-[18px] font-dmsans cursor-pointer bg-[#4F46E5] text-[#FFFFFF] px-5 py-2 ">
          Register
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
